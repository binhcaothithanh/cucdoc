
// import React, { useCallback, useState } from 'react';
// import {
//     View,
//     Text,
//     FlatList,
//     TouchableOpacity,
//     Alert,
//     ActivityIndicator,
//     RefreshControl,
//     Modal,
//     TextInput,
//     ScrollView,
// } from 'react-native';

// import AppImage from '../../components/common/AppImage';
// import useAppImagePicker from '../../hooks/useAppImagePicker';

// import { useDispatch, useSelector } from 'react-redux';
// import { useFocusEffect } from '@react-navigation/native';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import {
//     fetchCustomerBookings,
//     fetchBookingDetail,
//     cancelCustomerBooking,
//     submitCustomerPayment,
// } from '../../store/slices/bookingSlice';
// import { styles as Styles, COLORS } from './Style';

// const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

// const STATUS_LABELS = {
//     pending: 'Chờ Provider phản hồi',
//     accepted: 'Đã được chấp nhận',
//     in_progress: 'Đang thực hiện',
//     awaiting_payment: 'Chờ thanh toán',
//     payment_submitted: 'Chờ Provider xác nhận tiền',
//     payment_disputed: 'Thanh toán đang tranh chấp',
//     completed: 'Hoàn tất',
//     rejected: 'Provider đã từ chối',
//     cancelled: 'Đã hủy',
// };

// export default function CustomerBookingsScreen() {
//     const dispatch = useDispatch();
//     const { customerBookings = [], isLoading, actionLoading } = useSelector(
//         (state) => state.booking
//     );

//     const [isRefreshing, setIsRefreshing] = useState(false);
//     const [cancellingId, setCancellingId] = useState(null);
//     const [paymentBooking, setPaymentBooking] = useState(null);
//     const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
//     const [actualAmount, setActualAmount] = useState('');
//     const [paymentNote, setPaymentNote] = useState('');

//     const {
//         imageUri: postImage,
//         setImageUri: setPostImage,
//         pickImage,
//         isPicking,
//     } = useAppImagePicker({
//         allowsEditing: false,
//         quality: 0.9,
//         selectionLimit: 1,
//     });

//     const [isOpeningPayment, setIsOpeningPayment] = useState(false);

//     const loadBookings = useCallback(() => {
//         dispatch(fetchCustomerBookings());
//     }, [dispatch]);

//     useFocusEffect(
//         useCallback(() => {
//             loadBookings();
//         }, [loadBookings])
//     );

//     const handleRefresh = async () => {
//         setIsRefreshing(true);
//         await dispatch(fetchCustomerBookings());
//         setIsRefreshing(false);
//     };

//     const handleCancel = (bookingId) => {
//         Alert.alert(
//             'Xác nhận hủy',
//             'Bạn có chắc chắn muốn gửi yêu cầu hủy đơn này không?',
//             [
//                 { text: 'Không', style: 'cancel' },
//                 {
//                     text: 'Đồng ý hủy',
//                     style: 'destructive',
//                     onPress: async () => {
//                         setCancellingId(bookingId);
//                         const result = await dispatch(cancelCustomerBooking({
//                             booking_id: bookingId,
//                             reason_code: 'customer_request',
//                         }));
//                         setCancellingId(null);

//                         if (cancelCustomerBooking.fulfilled.match(result)) {
//                             Alert.alert('Thành công', 'Đã hủy đơn.');
//                             loadBookings();
//                         } else {
//                             Alert.alert('Không thể hủy', result.payload || 'Đơn không thể hủy ở trạng thái hiện tại.');
//                         }
//                     },
//                 },
//             ]
//         );
//     };

//     const openPayment = async (booking) => {
//         setIsOpeningPayment(true);
//         const result = await dispatch(fetchBookingDetail(booking.id));
//         setIsOpeningPayment(false);

//         if (!fetchBookingDetail.fulfilled.match(result)) {
//             Alert.alert('Lỗi', result.payload || 'Không thể tải thông tin thanh toán.');
//             return;
//         }

//         setPaymentBooking(result.payload);
//         setPaymentMethod('bank_transfer');
//         setActualAmount(String(booking.total_price || ''));
//         setPaymentNote('');
//         setPostImage(null);
//     };

//     const handleSubmitPayment = async () => {
//         const amount = Number(actualAmount);
//         if (!Number.isFinite(amount) || amount <= 0) {
//             Alert.alert('Số tiền không hợp lệ', 'Vui lòng nhập số tiền đã thanh toán.');
//             return;
//         }

//         const result = await dispatch(submitCustomerPayment({
//             booking_id: paymentBooking.id,
//             payment_method: paymentMethod,
//             actual_amount: amount,
//             note: paymentNote.trim(),
//             bill_image: postImage,
//         }));

//         if (submitCustomerPayment.fulfilled.match(result)) {
//             setPaymentBooking(null);
//             setPostImage(null);

//             Alert.alert(
//                 'Đã gửi thanh toán',
//                 'Provider sẽ kiểm tra và xác nhận khoản thanh toán của bạn.'
//             );

//             loadBookings();
//         } else {
//             Alert.alert(
//                 'Không thể gửi thanh toán',
//                 result.payload || 'Vui lòng thử lại.'
//             );
//         }
//     };

//     const renderBooking = ({ item }) => (
//         <View style={Styles.bookingCard}>
//             <View style={Styles.cardHeaderRow}>
//                 <Text style={Styles.serviceTitle}>
//                     {item.service_title || 'Dịch vụ'}
//                 </Text>
//                 <Text style={Styles.statusText}>
//                     {STATUS_LABELS[item.status] || item.status}
//                 </Text>
//             </View>

//             <Text style={Styles.providerText}>
//                 Provider: {item.provider_name || item.provider_phone || 'Chưa có thông tin'}
//             </Text>
//             <Text style={Styles.priceText}>
//                 Giá đã chốt: {money(item.total_price)}
//             </Text>
//             {!!item.note && (
//                 <Text style={Styles.noteText}>
//                     Ghi chú: {item.note}
//                 </Text>
//             )}

//             {item.status === 'awaiting_payment' && (
//                 <TouchableOpacity
//                     style={Styles.payButton}
//                     onPress={() => openPayment(item)}
//                     disabled={isOpeningPayment}
//                 >
//                     {isOpeningPayment ? (
//                         <ActivityIndicator color={COLORS.white} />
//                     ) : (
//                         <Text style={Styles.payButtonText}>Thanh toán</Text>
//                     )}
//                 </TouchableOpacity>
//             )}

//             {item.status === 'payment_submitted' && (
//                 <Text style={Styles.paymentSubmittedText}>
//                     Đã gửi thông tin thanh toán. Đang chờ Provider xác nhận.
//                 </Text>
//             )}

//             {item.status === 'payment_disputed' && (
//                 <Text style={Styles.paymentDisputedText}>
//                     Có tranh chấp thanh toán. Vui lòng chờ bộ phận hỗ trợ xử lý.
//                 </Text>
//             )}

//             {['pending', 'accepted'].includes(item.status) && (
//                 <TouchableOpacity
//                     style={Styles.cancelBookingButton}
//                     onPress={() => handleCancel(item.id)}
//                     disabled={cancellingId === item.id}
//                 >
//                     {cancellingId === item.id ? (
//                         <ActivityIndicator color={COLORS.danger} />
//                     ) : (
//                         <Text style={Styles.cancelBookingButtonText}>Yêu cầu hủy đơn</Text>
//                     )}
//                 </TouchableOpacity>
//             )}
//         </View>
//     );

//     return (
//         <SafeAreaContainer style={Styles.screenContainer}>
//             <View style={Styles.contentContainer}>
//                 <Text style={Styles.screenTitle}>
//                     Đơn dịch vụ của tôi
//                 </Text>

//                 {isLoading && !isRefreshing ? (
//                     <View style={Styles.loadingContainer}>
//                         <ActivityIndicator size="large" color={COLORS.blue} />
//                     </View>
//                 ) : (
//                     <FlatList
//                         data={customerBookings}
//                         keyExtractor={(item) => String(item.id)}
//                         renderItem={renderBooking}
//                         refreshControl={
//                             <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
//                         }
//                         ListEmptyComponent={
//                             <Text style={Styles.emptyListText}>
//                                 Bạn chưa có yêu cầu dịch vụ nào.
//                             </Text>
//                         }
//                     />
//                 )}
//             </View>

//             <Modal
//                 visible={Boolean(paymentBooking)}
//                 transparent
//                 animationType="slide"
//                 onRequestClose={() => setPaymentBooking(null)}
//             >
//                 <View style={Styles.modalOverlay}>
//                     <View style={Styles.modalSheet}>
//                         <ScrollView keyboardShouldPersistTaps="handled">
//                             <Text style={Styles.modalTitle}>
//                                 Thanh toán đơn #{paymentBooking?.id}
//                             </Text>

//                             {paymentMethod === 'bank_transfer' && (
//                                 <View style={Styles.bankInfoBox}>
//                                     <Text style={Styles.bankInfoTitle}>Thông tin nhận chuyển khoản</Text>
//                                     <Text>Ngân hàng: {paymentBooking?.bank_name || 'Chưa cập nhật'}</Text>
//                                     <Text>Số tài khoản: {paymentBooking?.bank_account_number || 'Chưa cập nhật'}</Text>
//                                     <Text>Chủ tài khoản: {paymentBooking?.bank_account_holder || 'Chưa cập nhật'}</Text>
//                                 </View>
//                             )}

//                             <Text style={Styles.fieldLabel}>Phương thức thanh toán</Text>
//                             <View style={Styles.methodRow}>
//                                 {[
//                                     { value: 'bank_transfer', label: 'Chuyển khoản' },
//                                     { value: 'cash', label: 'Tiền mặt' },
//                                 ].map((option) => {
//                                     const isSelected = paymentMethod === option.value;
//                                     return (
//                                         <TouchableOpacity
//                                             key={option.value}
//                                             onPress={() => setPaymentMethod(option.value)}
//                                             style={[
//                                                 Styles.methodOption,
//                                                 option.value === 'bank_transfer' && Styles.methodOptionSpacer,
//                                                 isSelected && Styles.methodOptionActive,
//                                             ]}
//                                         >
//                                             <Text
//                                                 style={[
//                                                     Styles.methodOptionText,
//                                                     isSelected && Styles.methodOptionTextActive,
//                                                 ]}
//                                             >
//                                                 {option.label}
//                                             </Text>
//                                         </TouchableOpacity>
//                                     );
//                                 })}
//                             </View>

//                             <Text style={Styles.fieldLabel}>Số tiền thực tế đã thanh toán</Text>
//                             <TextInput
//                                 value={actualAmount}
//                                 onChangeText={setActualAmount}
//                                 keyboardType="decimal-pad"
//                                 placeholder="Nhập số tiền"
//                                 style={Styles.amountInput}
//                             />

//                             <Text style={Styles.fieldLabel}>Ghi chú (không bắt buộc)</Text>
//                             <TextInput
//                                 value={paymentNote}
//                                 onChangeText={setPaymentNote}
//                                 placeholder="Ví dụ: nội dung chuyển khoản..."
//                                 multiline
//                                 style={Styles.noteInput}
//                             />

//                             <View style={Styles.billSection}>
//                                 <Text style={Styles.billSectionLabel}>
//                                     Ảnh biên lai thanh toán
//                                 </Text>

//                                 <TouchableOpacity
//                                     onPress={pickImage}
//                                     disabled={isPicking}
//                                     style={Styles.uploadBox}
//                                 >
//                                     {isPicking ? (
//                                         <ActivityIndicator color={COLORS.blue} />
//                                     ) : (
//                                         <Text style={Styles.uploadBoxText}>
//                                             {postImage ? 'Chọn ảnh khác' : '＋ Chọn ảnh biên lai'}
//                                         </Text>
//                                     )}
//                                 </TouchableOpacity>

//                                 {postImage ? (
//                                     <View style={Styles.billPreviewContainer}>
//                                         <AppImage
//                                             imagePath={postImage}
//                                             type="booking_payment"
//                                             style={Styles.billImage}
//                                             contentFit="contain"
//                                         />

//                                         <TouchableOpacity
//                                             onPress={() => setPostImage(null)}
//                                             style={Styles.removeImageButton}
//                                         >
//                                             <Text style={Styles.removeImageText}>
//                                                 Xóa ảnh đã chọn
//                                             </Text>
//                                         </TouchableOpacity>
//                                     </View>
//                                 ) : (
//                                     <Text style={Styles.billHintText}>
//                                         Bạn có thể gửi ảnh biên lai để Provider đối chiếu thanh toán.
//                                     </Text>
//                                 )}
//                             </View>

//                             <TouchableOpacity
//                                 onPress={handleSubmitPayment}
//                                 disabled={actionLoading}
//                                 style={Styles.submitPaymentButton}
//                             >
//                                 {actionLoading ? (
//                                     <ActivityIndicator color={COLORS.white} />
//                                 ) : (
//                                     <Text style={Styles.submitPaymentButtonText}>Gửi thông tin thanh toán</Text>
//                                 )}
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 onPress={() => setPaymentBooking(null)}
//                                 style={Styles.closeModalButton}
//                             >
//                                 <Text style={Styles.closeModalText}>Đóng</Text>
//                             </TouchableOpacity>
//                         </ScrollView>
//                     </View>
//                 </View>
//             </Modal>
//         </SafeAreaContainer>
//     );
// }

import React, { useCallback, useMemo, useState } from 'react';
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
import CustomPicker from '../../components/common/CustomPicker';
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
import { styles as Styles, COLORS } from './Style';

const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

const STATUS_OPTIONS = [
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'pending', label: 'Chờ Provider phản hồi' },
    { value: 'accepted', label: 'Đã được chấp nhận' },
    { value: 'in_progress', label: 'Đang thực hiện' },
    { value: 'awaiting_payment', label: 'Chờ thanh toán' },
    { value: 'payment_submitted', label: 'Chờ Provider xác nhận tiền' },
    { value: 'payment_disputed', label: 'Thanh toán đang tranh chấp' },
    { value: 'completed', label: 'Hoàn tất' },
    { value: 'rejected', label: 'Provider đã từ chối' },
    { value: 'cancelled', label: 'Đã hủy' },
];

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

const getStatusStyle = (status) => {
    switch (status) {
        case 'pending':
            return Styles.statusPending;
        case 'accepted':
        case 'in_progress':
            return Styles.statusActive;
        case 'awaiting_payment':
        case 'payment_submitted':
            return Styles.statusPayment;
        case 'completed':
            return Styles.statusCompleted;
        case 'rejected':
        case 'cancelled':
            return Styles.statusMuted;
        case 'payment_disputed':
            return Styles.statusDisputed;
        default:
            return Styles.statusCompleted;
    }
};

export default function CustomerBookingsScreen({navigation}) {
    const dispatch = useDispatch();
    const { customerBookings = [], isLoading, actionLoading } = useSelector(
        (state) => state.booking
    );

    const [filterStatus, setFilterStatus] = useState('all');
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
        dispatch(fetchCustomerBookings(filterStatus));
    }, [dispatch, filterStatus]);

    useFocusEffect(
        useCallback(() => {
            loadBookings();
        }, [loadBookings])
    );

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchCustomerBookings(filterStatus));
        setIsRefreshing(false);
    };

    const handleStatusChange = (nextStatus) => {
        setFilterStatus(nextStatus);
    };

    const filteredBookings = useMemo(() => {
        if (filterStatus === 'all') return customerBookings;
        return customerBookings.filter((item) => item.status === filterStatus);
    }, [customerBookings, filterStatus]);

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
        setPostImage(null);
    };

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

    // const renderBooking = ({ item }) => (
    //     <View style={Styles.bookingCard}>
    //         <View style={Styles.cardHeaderRow}>
    //             <Text style={Styles.serviceTitle} numberOfLines={1}>
    //                 {item.service_title || 'Dịch vụ'}
    //             </Text>
    //             <Text style={[Styles.customerStatusText, getStatusStyle(item.status)]}>
    //                 {STATUS_LABELS[item.status] || item.status}
    //             </Text>
    //         </View>

    //         <Text style={Styles.providerText}>
    //             Provider: {item.provider_name || item.provider_phone || 'Chưa có thông tin'}
    //         </Text>
    //         <Text style={Styles.priceText}>
    //             Giá đã chốt: {money(item.total_price)}
    //         </Text>
    //         {!!item.note && (
    //             <Text style={Styles.noteText}>
    //                 Ghi chú: {item.note}
    //             </Text>
    //         )}

    //         {item.status === 'awaiting_payment' && (
    //             <TouchableOpacity
    //                 style={Styles.payButton}
    //                 onPress={() => openPayment(item)}
    //                 disabled={isOpeningPayment}
    //             >
    //                 {isOpeningPayment ? (
    //                     <ActivityIndicator color={COLORS.white} />
    //                 ) : (
    //                     <Text style={Styles.payButtonText}>Thanh toán</Text>
    //                 )}
    //             </TouchableOpacity>
    //         )}

    //         {item.status === 'payment_submitted' && (
    //             <Text style={Styles.paymentSubmittedText}>
    //                 Đã gửi thông tin thanh toán. Đang chờ Provider xác nhận.
    //             </Text>
    //         )}

    //         {item.status === 'payment_disputed' && (
    //             <Text style={Styles.paymentDisputedText}>
    //                 Có tranh chấp thanh toán. Vui lòng chờ bộ phận hỗ trợ xử lý.
    //             </Text>
    //         )}

    //         {['pending', 'accepted'].includes(item.status) && (
    //             <TouchableOpacity
    //                 style={Styles.cancelBookingButton}
    //                 onPress={() => handleCancel(item.id)}
    //                 disabled={cancellingId === item.id}
    //             >
    //                 {cancellingId === item.id ? (
    //                     <ActivityIndicator color={COLORS.danger} />
    //                 ) : (
    //                     <Text style={Styles.cancelBookingButtonText}>Yêu cầu hủy đơn</Text>
    //                 )}
    //             </TouchableOpacity>
    //         )}
    //     </View>
    // );
const renderBooking = ({ item }) => (
        <TouchableOpacity
            style={Styles.bookingCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('CustomerBookingDetail', { bookingId: item.id })}
        >
            <View style={Styles.cardHeaderRow}>
                <Text style={Styles.serviceTitle} numberOfLines={1}>
                    {item.service_title || 'Dịch vụ'}
                </Text>
                <Text style={[Styles.customerStatusText, getStatusStyle(item.status)]}>
                    {STATUS_LABELS[item.status] || item.status}
                </Text>
            </View>

            <Text style={Styles.providerText}>
                Provider: {item.provider_name || item.provider_phone || 'Chưa có thông tin'}
            </Text>
            <Text style={Styles.priceText}>
                Giá đã chốt: {money(item.total_price)}
            </Text>
            {!!item.note && (
                <Text style={Styles.noteText} numberOfLines={2}>
                    Ghi chú: {item.note}
                </Text>
            )}

            {item.status === 'awaiting_payment' && (
                <TouchableOpacity
                    style={Styles.payButton}
                    onPress={() => openPayment(item)}
                    disabled={isOpeningPayment}
                >
                    {isOpeningPayment ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <Text style={Styles.payButtonText}>Thanh toán</Text>
                    )}
                </TouchableOpacity>
            )}

            {item.status === 'payment_submitted' && (
                <Text style={Styles.paymentSubmittedText}>
                    Đã gửi thông tin thanh toán. Đang chờ Provider xác nhận.
                </Text>
            )}

            {item.status === 'payment_disputed' && (
                <Text style={Styles.paymentDisputedText}>
                    Có tranh chấp thanh toán. Vui lòng chờ bộ phận hỗ trợ xử lý.
                </Text>
            )}

            {['pending', 'accepted'].includes(item.status) && (
                <TouchableOpacity
                    style={Styles.cancelBookingButton}
                    onPress={() => handleCancel(item.id)}
                    disabled={cancellingId === item.id}
                >
                    {cancellingId === item.id ? (
                        <ActivityIndicator color={COLORS.danger} />
                    ) : (
                        <Text style={Styles.cancelBookingButtonText}>Yêu cầu hủy đơn</Text>
                    )}
                </TouchableOpacity>
            )}

            <Text style={Styles.historyHintText}>
                Chạm để xem chi tiết đơn dịch vụ →
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaContainer style={Styles.screenContainer}>
            <View style={Styles.historyContainer}>
                <Text style={Styles.historyScreenTitle}>
                    Đơn dịch vụ của tôi
                </Text>

                {/* Dropdown lọc ghim cố định phía trên danh sách */}
                <View style={Styles.filterHeader}>
                    <CustomPicker
                        value={filterStatus}
                        options={STATUS_OPTIONS}
                        onSelect={handleStatusChange}
                        placeholder="Tất cả trạng thái"
                    />
                </View>

                {isLoading && !isRefreshing ? (
                    <View style={Styles.loadingContainer}>
                        <ActivityIndicator size="large" color={COLORS.blue} />
                    </View>
                ) : (
                    <FlatList
                        data={filteredBookings}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={renderBooking}
                        contentContainerStyle={Styles.historyListContent}
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                        }
                        ListEmptyComponent={
                            <Text style={Styles.emptyListText}>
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
                <View style={Styles.modalOverlay}>
                    <View style={Styles.modalSheet}>
                        <ScrollView keyboardShouldPersistTaps="handled">
                            <Text style={Styles.modalTitle}>
                                Thanh toán đơn #{paymentBooking?.id}
                            </Text>

                            {paymentMethod === 'bank_transfer' && (
                                <View style={Styles.bankInfoBox}>
                                    <Text style={Styles.bankInfoTitle}>Thông tin nhận chuyển khoản</Text>
                                    <Text>Ngân hàng: {paymentBooking?.bank_name || 'Chưa cập nhật'}</Text>
                                    <Text>Số tài khoản: {paymentBooking?.bank_account_number || 'Chưa cập nhật'}</Text>
                                    <Text>Chủ tài khoản: {paymentBooking?.bank_account_holder || 'Chưa cập nhật'}</Text>
                                </View>
                            )}

                            <Text style={Styles.fieldLabel}>Phương thức thanh toán</Text>
                            <View style={Styles.methodRow}>
                                {[
                                    { value: 'bank_transfer', label: 'Chuyển khoản' },
                                    { value: 'cash', label: 'Tiền mặt' },
                                ].map((option) => {
                                    const isSelected = paymentMethod === option.value;
                                    return (
                                        <TouchableOpacity
                                            key={option.value}
                                            onPress={() => setPaymentMethod(option.value)}
                                            style={[
                                                Styles.methodOption,
                                                option.value === 'bank_transfer' && Styles.methodOptionSpacer,
                                                isSelected && Styles.methodOptionActive,
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    Styles.methodOptionText,
                                                    isSelected && Styles.methodOptionTextActive,
                                                ]}
                                            >
                                                {option.label}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            <Text style={Styles.fieldLabel}>Số tiền thực tế đã thanh toán</Text>
                            <TextInput
                                value={actualAmount}
                                onChangeText={setActualAmount}
                                keyboardType="decimal-pad"
                                placeholder="Nhập số tiền"
                                style={Styles.amountInput}
                            />

                            <Text style={Styles.fieldLabel}>Ghi chú (không bắt buộc)</Text>
                            <TextInput
                                value={paymentNote}
                                onChangeText={setPaymentNote}
                                placeholder="Ví dụ: nội dung chuyển khoản..."
                                multiline
                                style={Styles.noteInput}
                            />

                            <View style={Styles.billSection}>
                                <Text style={Styles.billSectionLabel}>
                                    Ảnh biên lai thanh toán
                                </Text>

                                <TouchableOpacity
                                    onPress={pickImage}
                                    disabled={isPicking}
                                    style={Styles.uploadBox}
                                >
                                    {isPicking ? (
                                        <ActivityIndicator color={COLORS.blue} />
                                    ) : (
                                        <Text style={Styles.uploadBoxText}>
                                            {postImage ? 'Chọn ảnh khác' : '＋ Chọn ảnh biên lai'}
                                        </Text>
                                    )}
                                </TouchableOpacity>

                                {postImage ? (
                                    <View style={Styles.billPreviewContainer}>
                                        <AppImage
                                            imagePath={postImage}
                                            type="booking_payment"
                                            style={Styles.billImage}
                                            contentFit="contain"
                                        />

                                        <TouchableOpacity
                                            onPress={() => setPostImage(null)}
                                            style={Styles.removeImageButton}
                                        >
                                            <Text style={Styles.removeImageText}>
                                                Xóa ảnh đã chọn
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    <Text style={Styles.billHintText}>
                                        Bạn có thể gửi ảnh biên lai để Provider đối chiếu thanh toán.
                                    </Text>
                                )}
                            </View>

                            <TouchableOpacity
                                onPress={handleSubmitPayment}
                                disabled={actionLoading}
                                style={Styles.submitPaymentButton}
                            >
                                {actionLoading ? (
                                    <ActivityIndicator color={COLORS.white} />
                                ) : (
                                    <Text style={Styles.submitPaymentButtonText}>Gửi thông tin thanh toán</Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => setPaymentBooking(null)}
                                style={Styles.closeModalButton}
                            >
                                <Text style={Styles.closeModalText}>Đóng</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaContainer>
    );
}