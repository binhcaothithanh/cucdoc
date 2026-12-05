import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, Linking, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { fetchBookingDetail, updateBookingStatusThunk, providerConfirmPayment } from '../../store/slices/bookingSlice';

export default function ProviderBookingDetailScreen({ route, navigation }) {
    const { bookingId } = route.params;
    const dispatch = useDispatch();
    
    // Lấy dữ liệu và trạng thái từ Redux store
    const { currentBooking, isLoading, actionLoading } = useSelector((state) => state.booking);

    useEffect(() => {
        dispatch(fetchBookingDetail(bookingId));
    }, [bookingId]);

    // Gọi điện trực tiếp cho khách
    const handleCallCustomer = (phone) => {
        if (!phone) {
            Alert.alert('Thông báo', 'Khách hàng chưa cập nhật số điện thoại.');
            return;
        }
        Linking.openURL(`tel:${phone}`).catch(() => {
            Alert.alert('Lỗi', 'Không thể gọi điện trên thiết bị này.');
        });
    };

    // Provider bấm Accept
    const handleAccept = async () => {
        const result = await dispatch(updateBookingStatusThunk({ booking_id: bookingId, status: 'confirmed' }));

        if (updateBookingStatusThunk.fulfilled.match(result)) {
            Alert.alert('Thành công', 'Đã nhận phiên làm việc! Trạng thái của bạn chuyển sang Bận.');
            dispatch(fetchBookingDetail(bookingId));
        } else {
            Alert.alert('Lỗi', result.payload || 'Thao tác thất bại.');
        }
    };

    // Provider xác nhận nhận tiền (Đóng phiên)
    const handleConfirmPayment = async () => {
        const result = await dispatch(providerConfirmPayment(bookingId));

        if (providerConfirmPayment.fulfilled.match(result)) {
            Alert.alert('Hoàn tất', 'Đã xác nhận thanh toán thành công!');
            navigation.goBack();
        } else {
            Alert.alert('Lỗi', result.payload || 'Thao tác thất bại.');
        }
    };

    if (isLoading && !currentBooking) {
        return (
            <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#007AFF" />
            </SafeAreaContainer>
        );
    }

    if (!currentBooking) {
        return (
            <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Không tìm thấy thông tin đơn.</Text>
            </SafeAreaContainer>
        );
    }

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <ScrollView contentContainerStyle={{ padding: 16 }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#007AFF', marginBottom: 15 }}>Chi tiết Phiên Làm Việc</Text>

                {/* Thông tin dịch vụ */}
                <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Dịch vụ: {currentBooking.service_title}</Text>
                    <Text style={{ fontSize: 16, color: '#e63946', fontWeight: 'bold', marginTop: 5 }}>
                        Thanh toán: {Number(currentBooking.total_price).toLocaleString()} VNĐ
                    </Text>
                    <Text style={{ color: '#666', marginTop: 5, textTransform: 'capitalize' }}>
                        Trạng thái hiện tại: <Text style={{ fontWeight: 'bold', color: '#007AFF' }}>{currentBooking.status}</Text>
                    </Text>
                </View>

                {/* Thông tin khách hàng */}
                <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 20 }}>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 10, color: '#333' }}>Thông tin Khách hàng</Text>
                    <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#000' }}>{currentBooking.customer_name || 'Khách lẻ'}</Text>
                    <Text style={{ color: '#555', marginTop: 3 }}>SĐT: {currentBooking.customer_phone || 'Chưa cung cấp'}</Text>

                    {/* Nút xem Profile khách hàng (Chứa số sao đánh giá sau này) */}
                    <TouchableOpacity 
                        style={{ backgroundColor: '#e9ecef', padding: 10, borderRadius: 6, alignItems: 'center', marginTop: 10 }}
                        onPress={() => {
                            Alert.alert('Tính năng đang phát triển', 'Sẽ hiển thị số sao và lịch sử đánh giá của khách hàng ở đây.');
                        }}
                    >
                        <Text style={{ color: '#495057', fontWeight: 'bold', fontSize: 13 }}>⭐ Xem Profile & Lịch sử đánh giá của khách</Text>
                    </TouchableOpacity>

                    {/* Nút Gọi ngay */}
                    {currentBooking.status === 'confirmed' && (
                        <TouchableOpacity 
                            style={{ backgroundColor: '#007AFF', padding: 12, borderRadius: 6, alignItems: 'center', marginTop: 12 }}
                            onPress={() => handleCallCustomer(currentBooking.customer_phone)}
                        >
                            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 15 }}>📞 Gọi {currentBooking.customer_phone}</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Khu vực hành động (Action Buttons) */}
                {currentBooking.status === 'pending' && (
                    <TouchableOpacity
                        style={{ backgroundColor: '#28a745', padding: 15, borderRadius: 8, alignItems: 'center' }}
                        onPress={handleAccept}
                        disabled={actionLoading}
                    >
                        {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Chấp nhận phiên làm việc</Text>}
                    </TouchableOpacity>
                )}

                {currentBooking.status === 'customer_finished' && (
                    <View style={{ backgroundColor: '#fff3cd', padding: 15, borderRadius: 8 }}>
                        <Text style={{ color: '#856404', fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }}>
                            ⚠ Khách đã báo hoàn thành! Hãy kiểm tra tiền mặt hoặc tài khoản.
                        </Text>
                        <TouchableOpacity
                            style={{ backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center' }}
                            onPress={handleConfirmPayment}
                            disabled={actionLoading}
                        >
                            {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Xác nhận đã nhận tiền (Đóng phiên)</Text>}
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}