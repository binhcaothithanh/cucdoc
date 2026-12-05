import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { fetchCustomerBookings, cancelCustomerBooking } from '../../store/slices/bookingSlice';

export default function CustomerBookingsScreen({ navigation }) {
    const dispatch = useDispatch();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [cancellingId, setCancellingId] = useState(null);

    const { customerBookings = [], isLoading } = useSelector((state) => state.booking);

    // Tự động load lại danh sách mới nhất mỗi khi mở màn hình
    useFocusEffect(
        useCallback(() => {
            dispatch(fetchCustomerBookings());
        }, [])
    );

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchCustomerBookings());
        setIsRefreshing(false);
    };

    // Xử lý hủy đơn
    const handleCancel = (bookingId) => {
        Alert.alert(
            'Xác nhận hủy',
            'Bạn có chắc chắn muốn hủy đơn đặt lịch này không?',
            [
                { text: 'Không', style: 'cancel' },
                { 
                    text: 'Đồng ý hủy', 
                    style: 'destructive',
                    onPress: async () => {
                        setCancellingId(bookingId);
                        const result = await dispatch(cancelCustomerBooking(bookingId));
                        setCancellingId(null);

                        if (cancelCustomerBooking.fulfilled.match(result)) {
                            Alert.alert('Thành công', 'Đã hủy đơn đặt lịch.');
                            dispatch(fetchCustomerBookings()); // Refresh lại danh sách
                        } else {
                            Alert.alert('Lỗi', result.payload || 'Không thể hủy đơn.');
                        }
                    }
                }
            ]
        );
    };

    // Hàm đổi màu sắc hiển thị trạng thái cho trực quan
    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending':
                return { text: 'Chờ duyệt', color: '#f39c12', bg: '#fef5e7' };
            case 'confirmed':
                return { text: 'Đã chấp nhận', color: '#27ae60', bg: '#e8f8f5' };
            case 'completed':
                return { text: 'Đã hoàn thành', color: '#2980b9', bg: '#ebf5fb' };
            case 'cancelled':
                return { text: 'Đã hủy', color: '#c0392b', bg: '#fus2d6' };
            default:
                return { text: status, color: '#7f8c8d', bg: '#f2f4f4' };
        }
    };

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <View style={{ flex: 1, padding: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>Lịch sử Đặt lịch của tôi</Text>

                {isLoading && !isRefreshing ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#007AFF" />
                    </View>
                ) : (
                    <FlatList
                        data={customerBookings}
                        keyExtractor={(item) => item.id.toString()}
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                        }
                        renderItem={({ item }) => {
                            const badge = getStatusBadge(item.status);
                            return (
                                <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 }}>
                                    {/* Header card: Tên dịch vụ & Badge trạng thái */}
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1 }} numberOfLines={1}>
                                            {item.service_title}
                                        </Text>
                                        <View style={{ backgroundColor: badge.bg, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                                            <Text style={{ color: badge.color, fontSize: 12, fontWeight: 'bold' }}>{badge.text}</Text>
                                        </View>
                                    </View>

                                    <Text style={{ color: '#555', marginTop: 2 }}>
                                        Huấn luyện viên/Provider: <Text style={{ fontWeight: 'bold' }}>{item.provider_name || item.provider_phone}</Text>
                                    </Text>
                                    <Text style={{ color: '#555', marginTop: 2 }}>
                                        Thời gian: <Text style={{ fontWeight: 'bold' }}>{item.booking_date} - {item.start_time}</Text>
                                    </Text>
                                    <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 2 }}>
                                        Tổng tiền: {Number(item.total_price).toLocaleString()} VNĐ
                                    </Text>
                                    
                                    {item.note ? (
                                        <Text style={{ color: '#666', fontStyle: 'italic', marginTop: 4 }}>Ghi chú của bạn: "{item.note}"</Text>
                                    ) : null}

                                    {/* Nút hủy đơn nếu trạng thái là pending */}
                                    {item.status === 'pending' && (
                                        <View style={{ flexDirection: 'row', marginTop: 12, justifyContent: 'flex-end' }}>
                                            <TouchableOpacity
                                                style={{ backgroundColor: '#dc3545', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 }}
                                                onPress={() => handleCancel(item.id)}
                                                disabled={cancellingId === item.id}
                                            >
                                                {cancellingId === item.id ? (
                                                    <ActivityIndicator size="small" color="#fff" />
                                                ) : (
                                                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>Hủy lịch hẹn</Text>
                                                )}
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </View>
                            );
                        }}
                        ListEmptyComponent={
                            <Text style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>Bạn chưa đặt lịch dịch vụ nào.</Text>
                        }
                    />
                )}
            </View>
        </SafeAreaContainer>
    );
}