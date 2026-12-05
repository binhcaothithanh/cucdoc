import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    RefreshControl,
    Modal,
    TextInput,
    ScrollView,
} from 'react-native';

import AppImage from '../../components/common/AppImage';
import useAppImagePicker from '../../hooks/useAppImagePicker';

import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import {
    fetchCustomerBookings,
    fetchBookingDetail,
    cancelCustomerBooking,
    submitCustomerPayment,
} from '../../store/slices/bookingSlice';

const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

const STATUS_LABELS = {
    pending: 'Chờ Provider phản hồi',
    accepted: 'Đã được chấp nhận',
    in_progress: 'Đang thực hiện',
    awaiting_payment: 'Chờ thanh toán',
    payment_submitted: 'Chờ Provider xác nhận tiền',
    payment_disputed: 'Thanh toán đang tranh chấp',
    completed: 'Hoàn tất',
    rejected: 'Provider đã từ chối',
    cancelled: 'Đã hủy',
};

export default function CustomerBookingsScreen() {
    const dispatch = useDispatch();
    const { customerBookings = [], isLoading, actionLoading } = useSelector(
        (state) => state.booking
    );

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [cancellingId, setCancellingId] = useState(null);
    const [paymentBooking, setPaymentBooking] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
    const [actualAmount, setActualAmount] = useState('');
    const [paymentNote, setPaymentNote] = useState('');

    const {
        imageUri: postImage,
        setImageUri: setPostImage,
        pickImage,
        isPicking,
    } = useAppImagePicker({
        allowsEditing: false,
        quality: 0.9,
        selectionLimit: 1,
    });

    const [isOpeningPayment, setIsOpeningPayment] = useState(false);

    const loadBookings = useCallback(() => {
        dispatch(fetchCustomerBookings());
    }, [dispatch]);

    useFocusEffect(
        useCallback(() => {
            loadBookings();
        }, [loadBookings])
    );

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchCustomerBookings());
        setIsRefreshing(false);
    };

    const handleCancel = (bookingId) => {
        Alert.alert(
            'Xác nhận hủy',
            'Bạn có chắc chắn muốn gửi yêu cầu hủy đơn này không?',
            [
                { text: 'Không', style: 'cancel' },
                {
                    text: 'Đồng ý hủy',
                    style: 'destructive',
                    onPress: async () => {
                        setCancellingId(bookingId);
                        const result = await dispatch(cancelCustomerBooking({
                            booking_id: bookingId,
                            reason_code: 'customer_request',
                        }));
                        setCancellingId(null);

                        if (cancelCustomerBooking.fulfilled.match(result)) {
                            Alert.alert('Thành công', 'Đã hủy đơn.');
                            loadBookings();
                        } else {
                            Alert.alert('Không thể hủy', result.payload || 'Đơn không thể hủy ở trạng thái hiện tại.');
                        }
                    },
                },
            ]
        );
    };

    const openPayment = async (booking) => {
        setIsOpeningPayment(true);
        const result = await dispatch(fetchBookingDetail(booking.id));
        setIsOpeningPayment(false);

        if (!fetchBookingDetail.fulfilled.match(result)) {
            Alert.alert('Lỗi', result.payload || 'Không thể tải thông tin thanh toán.');
            return;
        }

        setPaymentBooking(result.payload);
        setPaymentMethod('bank_transfer');
        setActualAmount(String(booking.total_price || ''));
        setPaymentNote('');
        setBillImage(null);
    };

    // const pickBillImage = async () => {
    //     try {
    //         const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    //         if (!permission.granted) {
    //             Alert.alert('Quyền truy cập', 'Ứng dụng cần quyền truy cập thư viện ảnh.');
    //             return;
    //         }

    //         const result = await ImagePicker.launchImageLibraryAsync({
    //             mediaTypes: ['images'],
    //             allowsEditing: false,
    //             quality: 0.85,
    //             selectionLimit: 1,
    //             ...(ImagePicker.UIImagePickerPreferredAssetRepresentationMode
    //                 ? {
    //                     preferredAssetRepresentationMode:
    //                         ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
    //                 }
    //                 : {}),
    //         });

    //         if (!result.canceled && result.assets?.length) {
    //             setBillImage(result.assets[0]);
    //         }
    //     } catch (error) {
    //         Alert.alert('Lỗi', 'Không thể chọn ảnh biên lai.');
    //     }
    // };

    const handleSubmitPayment = async () => {
        const amount = Number(actualAmount);
        if (!Number.isFinite(amount) || amount <= 0) {
            Alert.alert('Số tiền không hợp lệ', 'Vui lòng nhập số tiền đã thanh toán.');
            return;
        }

        const result = await dispatch(submitCustomerPayment({
            booking_id: paymentBooking.id,
            payment_method: paymentMethod,
            actual_amount: amount,
            note: paymentNote.trim(),
            bill_image: postImage,
        }));

        if (submitCustomerPayment.fulfilled.match(result)) {
            setPaymentBooking(null);
            setPostImage(null);

            Alert.alert(
                'Đã gửi thanh toán',
                'Provider sẽ kiểm tra và xác nhận khoản thanh toán của bạn.'
            );

            loadBookings();
        } else {
            Alert.alert(
                'Không thể gửi thanh toán',
                result.payload || 'Vui lòng thử lại.'
            );
        }
    };

    const renderBooking = ({ item }) => (
        <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1, marginRight: 8 }}>
                    {item.service_title || 'Dịch vụ'}
                </Text>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#007AFF', maxWidth: '48%', textAlign: 'right' }}>
                    {STATUS_LABELS[item.status] || item.status}
                </Text>
            </View>

            <Text style={{ color: '#555', marginTop: 7 }}>
                Provider: {item.provider_name || item.provider_phone || 'Chưa có thông tin'}
            </Text>
            <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 5 }}>
                Giá đã chốt: {money(item.total_price)}
            </Text>
            {!!item.note && (
                <Text style={{ color: '#666', fontStyle: 'italic', marginTop: 5 }}>
                    Ghi chú: {item.note}
                </Text>
            )}

            {item.status === 'awaiting_payment' && (
                <TouchableOpacity
                    style={{ backgroundColor: '#28a745', padding: 11, borderRadius: 7, alignItems: 'center', marginTop: 12 }}
                    onPress={() => openPayment(item)}
                    disabled={isOpeningPayment}
                >
                    {isOpeningPayment
                        ? <ActivityIndicator color="#fff" />
                        : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Thanh toán</Text>}
                </TouchableOpacity>
            )}

            {item.status === 'payment_submitted' && (
                <Text style={{ color: '#856404', marginTop: 10 }}>
                    Đã gửi thông tin thanh toán. Đang chờ Provider xác nhận.
                </Text>
            )}

            {item.status === 'payment_disputed' && (
                <Text style={{ color: '#b42318', marginTop: 10 }}>
                    Có tranh chấp thanh toán. Vui lòng chờ bộ phận hỗ trợ xử lý.
                </Text>
            )}

            {['pending', 'accepted'].includes(item.status) && (
                <TouchableOpacity
                    style={{ borderWidth: 1, borderColor: '#dc3545', padding: 9, borderRadius: 7, alignItems: 'center', marginTop: 10 }}
                    onPress={() => handleCancel(item.id)}
                    disabled={cancellingId === item.id}
                >
                    {cancellingId === item.id
                        ? <ActivityIndicator color="#dc3545" />
                        : <Text style={{ color: '#dc3545', fontWeight: '600' }}>Yêu cầu hủy đơn</Text>}
                </TouchableOpacity>
            )}
        </View>
    );

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <View style={{ flex: 1, padding: 16 }}>
                <Text style={{ fontSize: 19, fontWeight: 'bold', marginBottom: 15 }}>
                    Đơn dịch vụ của tôi
                </Text>

                {isLoading && !isRefreshing ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#007AFF" />
                    </View>
                ) : (
                    <FlatList
                        data={customerBookings}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={renderBooking}
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                        }
                        ListEmptyComponent={
                            <Text style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>
                                Bạn chưa có yêu cầu dịch vụ nào.
                            </Text>
                        }
                    />
                )}
            </View>

            <Modal
                visible={Boolean(paymentBooking)}
                transparent
                animationType="slide"
                onRequestClose={() => setPaymentBooking(null)}
            >
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' }}>
                    <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 18, borderTopRightRadius: 18, maxHeight: '90%', padding: 18 }}>
                        <ScrollView keyboardShouldPersistTaps="handled">
                            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>
                                Thanh toán đơn #{paymentBooking?.id}
                            </Text>

                            {paymentMethod === 'bank_transfer' && (
                                <View style={{ backgroundColor: '#f1f5f9', padding: 12, borderRadius: 8, marginBottom: 14 }}>
                                    <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Thông tin nhận chuyển khoản</Text>
                                    <Text>Ngân hàng: {paymentBooking?.bank_name || 'Chưa cập nhật'}</Text>
                                    <Text>Số tài khoản: {paymentBooking?.bank_account_number || 'Chưa cập nhật'}</Text>
                                    <Text>Chủ tài khoản: {paymentBooking?.bank_account_holder || 'Chưa cập nhật'}</Text>
                                </View>
                            )}

                            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Phương thức thanh toán</Text>
                            <View style={{ flexDirection: 'row', marginBottom: 14 }}>
                                {[
                                    { value: 'bank_transfer', label: 'Chuyển khoản' },
                                    { value: 'cash', label: 'Tiền mặt' },
                                ].map((option) => (
                                    <TouchableOpacity
                                        key={option.value}
                                        onPress={() => setPaymentMethod(option.value)}
                                        style={{
                                            flex: 1,
                                            padding: 11,
                                            marginRight: option.value === 'bank_transfer' ? 8 : 0,
                                            borderRadius: 7,
                                            borderWidth: 1,
                                            borderColor: paymentMethod === option.value ? '#007AFF' : '#ddd',
                                            backgroundColor: paymentMethod === option.value ? '#eff6ff' : '#fff',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <Text style={{ color: paymentMethod === option.value ? '#007AFF' : '#333', fontWeight: '600' }}>
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Số tiền thực tế đã thanh toán</Text>
                            <TextInput
                                value={actualAmount}
                                onChangeText={setActualAmount}
                                keyboardType="decimal-pad"
                                placeholder="Nhập số tiền"
                                style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 7, padding: 11, marginBottom: 12 }}
                            />

                            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Ghi chú (không bắt buộc)</Text>
                            <TextInput
                                value={paymentNote}
                                onChangeText={setPaymentNote}
                                placeholder="Ví dụ: nội dung chuyển khoản..."
                                multiline
                                style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 7, padding: 11, minHeight: 70, textAlignVertical: 'top', marginBottom: 12 }}
                            />

                            {/* Post bill image section */}
                            <View style={{ marginBottom: 16 }}>
                                <Text style={{ fontWeight: '600', marginBottom: 8 }}>
                                    Ảnh biên lai thanh toán
                                </Text>

                                <TouchableOpacity
                                    onPress={pickImage}
                                    disabled={isPicking}
                                    style={{
                                        borderWidth: 1,
                                        borderColor: '#007AFF',
                                        borderStyle: 'dashed',
                                        borderRadius: 10,
                                        padding: 14,
                                        alignItems: 'center',
                                        backgroundColor: '#f8fbff',
                                    }}
                                >
                                    {isPicking ? (
                                        <ActivityIndicator color="#007AFF" />
                                    ) : (
                                        <Text style={{ color: '#007AFF', fontWeight: '600' }}>
                                            {postImage ? 'Chọn ảnh khác' : '＋ Chọn ảnh biên lai'}
                                        </Text>
                                    )}
                                </TouchableOpacity>

                                {postImage ? (
                                    <View style={{ marginTop: 12 }}>
                                        <AppImage
                                            imagePath={postImage}
                                            type="booking_payment"
                                            style={{
                                                width: '100%',
                                                height: 220,
                                                borderRadius: 10,
                                                overflow: 'hidden',
                                            }}
                                            contentFit="contain"
                                        />

                                        <TouchableOpacity
                                            onPress={() => setPostImage(null)}
                                            style={{
                                                marginTop: 8,
                                                padding: 9,
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Text style={{ color: '#dc3545', fontWeight: '600' }}>
                                                Xóa ảnh đã chọn
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    <Text style={{ color: '#888', fontSize: 12, marginTop: 8 }}>
                                        Bạn có thể gửi ảnh biên lai để Provider đối chiếu thanh toán.
                                    </Text>
                                )}
                            </View>
                            {/* <TouchableOpacity
                                onPress={pickBillImage}
                                style={{ borderWidth: 1, borderColor: '#007AFF', borderRadius: 7, padding: 11, alignItems: 'center', marginBottom: 14 }}
                            >
                                <Text style={{ color: '#007AFF', fontWeight: '600' }}>
                                    {billImage ? `Đã chọn: ${billImage.fileName || 'Ảnh biên lai'}` : 'Chọn ảnh biên lai (không bắt buộc)'}
                                </Text>
                            </TouchableOpacity> */}

                            <TouchableOpacity
                                onPress={handleSubmitPayment}
                                disabled={actionLoading}
                                style={{ backgroundColor: '#28a745', borderRadius: 8, padding: 14, alignItems: 'center' }}
                            >
                                {actionLoading
                                    ? <ActivityIndicator color="#fff" />
                                    : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Gửi thông tin thanh toán</Text>}
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => setPaymentBooking(null)}
                                style={{ padding: 13, alignItems: 'center' }}
                            >
                                <Text style={{ color: '#666' }}>Đóng</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaContainer>
    );
}
