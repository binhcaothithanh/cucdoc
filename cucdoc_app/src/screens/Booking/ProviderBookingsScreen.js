// // import React, { useState, useCallback } from 'react';
// // import { View, Text, FlatList, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { useFocusEffect } from '@react-navigation/native';
// // import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// // import { fetchProviderBookings, updateBookingStatusThunk } from '../../store/slices/bookingSlice'; // <-- Import đúng chuẩn module booking

// // export default function ProviderBookingsScreen() {
// //     const dispatch = useDispatch();
// //     const [filterStatus, setFilterStatus] = useState('pending');
// //     const [isRefreshing, setIsRefreshing] = useState(false);
// //     const [loadingId, setLoadingId] = useState(null);

// //     // Lấy dữ liệu từ bookingSlice độc lập
// //     const { providerBookings = [], isLoading } = useSelector((state) => state.booking);

// //     // Tự động gọi Thunk lấy dữ liệu mới nhất mỗi khi màn hình được focus
// //     useFocusEffect(
// //         useCallback(() => {
// //             dispatch(fetchProviderBookings(filterStatus));
// //         }, [dispatch, filterStatus])
// //     );

// //     // Hàm kéo để làm mới (Pull-to-refresh)
// //     const handleRefresh = async () => {
// //         setIsRefreshing(true);
// //         await dispatch(fetchProviderBookings(filterStatus));
// //         setIsRefreshing(false);
// //     };

// //     // Xử lý cập nhật trạng thái đơn thông qua Thunk chuyên biệt
// //     const handleAction = async (bookingId, status) => {
// //         setLoadingId(bookingId);
// //         const resultAction = await dispatch(updateBookingStatusThunk({ booking_id: bookingId, status }));
// //         setLoadingId(null);

// //         if (updateBookingStatusThunk.fulfilled.match(resultAction)) {
// //             Alert.alert('Thành công', status === 'confirmed' ? 'Đã chấp nhận đơn đặt lịch!' : 'Đã từ chối đơn.');
// //             // Gọi lại thunk để làm mới danh sách
// //             dispatch(fetchProviderBookings(filterStatus));
// //         } else {
// //             Alert.alert('Lỗi', resultAction.payload || 'Không thể thao tác.');
// //         }
// //     };

// //     return (
// //         <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
// //             <View style={{ flex: 1, padding: 16 }}>
// //                 <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Quản lý Đơn Đặt Lịch</Text>
                
// //                 {/* Bộ lọc trạng thái */}
// //                 <View style={{ flexDirection: 'row', marginBottom: 15 }}>
// //                     {['pending', 'confirmed', 'cancelled'].map((st) => (
// //                         <TouchableOpacity
// //                             key={st}
// //                             style={{ 
// //                                 flex: 1, 
// //                                 padding: 8, 
// //                                 backgroundColor: filterStatus === st ? '#007AFF' : '#e0e0e0', 
// //                                 alignItems: 'center', 
// //                                 borderRadius: 4, 
// //                                 marginHorizontal: 2 
// //                             }}
// //                             onPress={() => setFilterStatus(st)}
// //                         >
// //                             <Text style={{ color: filterStatus === st ? '#fff' : '#333', fontWeight: 'bold', textTransform: 'capitalize' }}>
// //                                 {st}
// //                             </Text>
// //                         </TouchableOpacity>
// //                     ))}
// //                 </View>

// //                 {/* Danh sách hiển thị */}
// //                 {isLoading && !isRefreshing ? (
// //                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
// //                         <ActivityIndicator size="large" color="#007AFF" />
// //                     </View>
// //                 ) : (
// //                     <FlatList
// //                         data={providerBookings}
// //                         keyExtractor={(item) => item.id.toString()}
// //                         refreshControl={
// //                             <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
// //                         }
// //                         renderItem={({ item }) => (
// //                             <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 }}>
// //                                 <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007AFF' }}>{item.service_title}</Text>
// //                                 <Text style={{ color: '#555', marginTop: 4 }}>
// //                                     Khách hàng: <Text style={{ fontWeight: 'bold' }}>{item.customer_name || item.customer_phone}</Text>
// //                                 </Text>
// //                                 <Text style={{ color: '#555', marginTop: 2 }}>
// //                                     Ngày hẹn: <Text style={{ fontWeight: 'bold' }}>{item.booking_date} - {item.start_time}</Text>
// //                                 </Text>
// //                                 <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 2 }}>
// //                                     Giá: {Number(item.total_price).toLocaleString()} VNĐ
// //                                 </Text>
// //                                 {item.note ? (
// //                                     <Text style={{ color: '#666', fontStyle: 'italic', marginTop: 4 }}>Ghi chú: "{item.note}"</Text>
// //                                 ) : null}

// //                                 {item.status === 'pending' && (
// //                                     <View style={{ flexDirection: 'row', marginTop: 12, justifyContent: 'flex-end' }}>
// //                                         <TouchableOpacity
// //                                             style={{ backgroundColor: '#dc3545', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 6, marginRight: 8 }}
// //                                             onPress={() => handleAction(item.id, 'cancelled')}
// //                                             disabled={loadingId === item.id}
// //                                         >
// //                                             <Text style={{ color: '#fff', fontWeight: 'bold' }}>Từ chối</Text>
// //                                         </TouchableOpacity>
// //                                         <TouchableOpacity
// //                                             style={{ backgroundColor: '#28a745', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 6 }}
// //                                             onPress={() => handleAction(item.id, 'confirmed')}
// //                                             disabled={loadingId === item.id}
// //                                         >
// //                                             {loadingId === item.id ? (
// //                                                 <ActivityIndicator size="small" color="#fff" />
// //                                             ) : (
// //                                                 <Text style={{ color: '#fff', fontWeight: 'bold' }}>Chấp nhận</Text>
// //                                             )}
// //                                         </TouchableOpacity>
// //                                     </View>
// //                                 )}
// //                             </View>
// //                         )}
// //                         ListEmptyComponent={
// //                             <Text style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>Không có đơn đặt lịch nào ở trạng thái này.</Text>
// //                         }
// //                     />
// //                 )}
// //             </View>
// //         </SafeAreaContainer>
// //     );
// // }


// import React, { useState, useCallback } from 'react';
// import { View, Text, FlatList, TouchableOpacity, Alert, ActivityIndicator, RefreshControl, Linking } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { useFocusEffect } from '@react-navigation/native';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import { fetchProviderBookings, updateBookingStatusThunk, providerConfirmPayment } from '../../store/slices/bookingSlice';

// export default function ProviderBookingsScreen() {
//     const dispatch = useDispatch();
//     const [filterStatus, setFilterStatus] = useState('pending');
//     const [isRefreshing, setIsRefreshing] = useState(false);
//     const [loadingId, setLoadingId] = useState(null);

//     const { providerBookings = [], isLoading } = useSelector((state) => state.booking);

//     useFocusEffect(
//         useCallback(() => {
//             dispatch(fetchProviderBookings(filterStatus));
//         }, [dispatch, filterStatus])
//     );

//     const handleRefresh = async () => {
//         setIsRefreshing(true);
//         await dispatch(fetchProviderBookings(filterStatus));
//         setIsRefreshing(false);
//     };

//     // Hàm thực hiện cuộc gọi trực tiếp tới số điện thoại khách hàng
//     const handleCallCustomer = (phoneNumber) => {
//         if (!phoneNumber) {
//             Alert.alert('Thông báo', 'Khách hàng không cung cấp số điện thoại.');
//             return;
//         }
//         Linking.openURL(`tel:${phoneNumber}`).catch(() => {
//             Alert.alert('Lỗi', 'Không thể thực hiện cuộc gọi trên thiết bị này.');
//         });
//     };

//     // Provider Accept đơn
//     const handleAccept = async (bookingId) => {
//         setLoadingId(bookingId);
//         const resultAction = await dispatch(updateBookingStatusThunk({ booking_id: bookingId, status: 'confirmed' }));
//         setLoadingId(null);

//         if (updateBookingStatusThunk.fulfilled.match(resultAction)) {
//             Alert.alert('Thành công', 'Đã nhận phiên làm việc! Trạng thái của bạn đã chuyển thành Bận (Busy).');
//             dispatch(fetchProviderBookings(filterStatus));
//         } else {
//             Alert.alert('Lỗi', resultAction.payload || 'Không thể thao tác.');
//         }
//     };

//     // Provider xác nhận đã nhận tiền (Kết thúc phiên, mở khóa về active)
//     const handleConfirmPayment = async (bookingId) => {
//         setLoadingId(bookingId);
//         const result = await dispatch(providerConfirmPayment(bookingId));
//         setLoadingId(null);

//         if (providerConfirmPayment.fulfilled.match(result)) {
//             Alert.alert('Hoàn tất', 'Đã xác nhận thanh toán! Phiên làm việc đã đóng.');
//             dispatch(fetchProviderBookings(filterStatus));
//         } else {
//             Alert.alert('Lỗi', result.payload || 'Không thể xác nhận.');
//         }
//     };

//     return (
//         <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
//             <View style={{ flex: 1, padding: 16 }}>
//                 <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Quản lý Phiên Làm Việc (Book Now)</Text>
                
//                 {/* Bộ lọc trạng thái */}
//                 <View style={{ flexDirection: 'row', marginBottom: 15 }}>
//                     {['pending', 'accepted', 'in_progress', 'awaiting_payment', 'payment_submitted', 'payment_disputed', 'completed', 'rejected', 'cancelled'].map((st) => (
//                         <TouchableOpacity
//                             key={st}
//                             style={{ 
//                                 flex: 1, 
//                                 padding: 6, 
//                                 backgroundColor: filterStatus === st ? '#007AFF' : '#e0e0e0', 
//                                 alignItems: 'center', 
//                                 borderRadius: 4, 
//                                 marginHorizontal: 2 
//                             }}
//                             onPress={() => setFilterStatus(st)}
//                         >
//                             <Text style={{ color: filterStatus === st ? '#fff' : '#333', fontSize: 11, fontWeight: 'bold', textTransform: 'capitalize' }} numberOfLines={1}>
//                                 {st === 'customer_finished' ? 'Chờ thanh toán' : st}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </View>

//                 {/* Danh sách */}
//                 {isLoading && !isRefreshing ? (
//                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                         <ActivityIndicator size="large" color="#007AFF" />
//                     </View>
//                 ) : (
//                     <FlatList
//                         data={providerBookings}
//                         keyExtractor={(item) => item.id.toString()}
//                         refreshControl={
//                             <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
//                         }
//                         renderItem={({ item }) => (
//                             <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 }}>
//                                 <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007AFF' }}>{item.service_title}</Text>
//                                 <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 4 }}>
//                                     Giá: {Number(item.total_price).toLocaleString()} VNĐ
//                                 </Text>

//                                 {/* Hiển thị thông tin khách hàng khi đã Accept */}
//                                 <View style={{ marginTop: 8, backgroundColor: '#f1f3f5', padding: 10, borderRadius: 6 }}>
//                                     <Text style={{ color: '#333', fontWeight: 'bold' }}>
//                                         Khách hàng: {item.customer_name || 'Khách lẻ'}
//                                     </Text>
//                                     <Text style={{ color: '#555', marginTop: 2 }}>
//                                         Số điện thoại: {item.customer_phone || 'Chưa có'}
//                                     </Text>

//                                     {/* Nút Gọi ngay cho khách */}
//                                     {item.status === 'confirmed' && (
//                                         <TouchableOpacity 
//                                             style={{ backgroundColor: '#007AFF', paddingVertical: 8, borderRadius: 6, alignItems: 'center', marginTop: 8 }}
//                                             onPress={() => handleCallCustomer(item.customer_phone)}
//                                         >
//                                             <Text style={{ color: '#fff', fontWeight: 'bold' }}>📞 Gọi ngay cho khách</Text>
//                                         </TouchableOpacity>
//                                     )}
//                                 </View>

//                                 {/* Trạng thái pending: Nút Chấp nhận */}
//                                 {item.status === 'pending' && (
//                                     <View style={{ flexDirection: 'row', marginTop: 12, justifyContent: 'flex-end' }}>
//                                         <TouchableOpacity
//                                             style={{ backgroundColor: '#28a745', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 6 }}
//                                             onPress={() => handleAccept(item.id)}
//                                             disabled={loadingId === item.id}
//                                         >
//                                             {loadingId === item.id ? (
//                                                 <ActivityIndicator size="small" color="#fff" />
//                                             ) : (
//                                                 <Text style={{ color: '#fff', fontWeight: 'bold' }}>Chấp nhận (Bắt đầu phiên)</Text>
//                                             )}
//                                         </TouchableOpacity>
//                                     </View>
//                                 )}

//                                 {/* Trạng thái khách đã ấn hoàn thành -> Chờ Provider xác nhận tiền */}
//                                 {item.status === 'customer_finished' && (
//                                     <View style={{ marginTop: 12, backgroundColor: '#fff3cd', padding: 10, borderRadius: 6 }}>
//                                         <Text style={{ color: '#856404', fontSize: 12, marginBottom: 8, fontWeight: 'bold' }}>
//                                             ⚠️ Khách đã bấm hoàn thành. Hãy kiểm tra tiền mặt / chuyển khoản!
//                                         </Text>
//                                         <TouchableOpacity
//                                             style={{ backgroundColor: '#28a745', paddingVertical: 10, borderRadius: 6, alignItems: 'center' }}
//                                             onPress={() => handleConfirmPayment(item.id)}
//                                             disabled={loadingId === item.id}
//                                         >
//                                             <Text style={{ color: '#fff', fontWeight: 'bold' }}>Xác nhận đã nhận tiền (Đóng phiên)</Text>
//                                         </TouchableOpacity>
//                                     </View>
//                                 )}
//                             </View>
//                         )}
//                         ListEmptyComponent={
//                             <Text style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>Không có phiên làm việc nào.</Text>
//                         }
//                     />
//                 )}
//             </View>
//         </SafeAreaContainer>
//     );
// }


import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { fetchProviderBookings } from '../../store/slices/bookingSlice';

export default function ProviderBookingsScreen({ navigation }) {
    const dispatch = useDispatch();
    const [filterStatus, setFilterStatus] = useState('pending');
    const [isRefreshing, setIsRefreshing] = useState(false);

    const { providerBookings = [], isLoading } = useSelector((state) => state.booking);

    useFocusEffect(
        useCallback(() => {
            dispatch(fetchProviderBookings(filterStatus));
        }, [dispatch, filterStatus])
    );

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await dispatch(fetchProviderBookings(filterStatus));
        setIsRefreshing(false);
    };

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <View style={{ flex: 1, padding: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Quản lý Phiên Làm Việc</Text>
                
                {/* Bộ lọc trạng thái */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{ marginBottom: 15, flexGrow: 0 }}
                >
                    <View style={{ flexDirection: 'row', gap: 6 }}>
                        {['pending', 'accepted', 'in_progress', 'awaiting_payment', 'payment_submitted', 'payment_disputed', 'completed', 'rejected', 'cancelled'].map((st) => (
                            <TouchableOpacity
                                key={st}
                                style={{
                                    minWidth: 88,
                                    paddingVertical: 8,
                                    paddingHorizontal: 10,
                                    backgroundColor: filterStatus === st ? '#007AFF' : '#e0e0e0',
                                    alignItems: 'center',
                                    borderRadius: 6,
                                }}
                                onPress={() => setFilterStatus(st)}
                            >
                                <Text style={{ color: filterStatus === st ? '#fff' : '#333', fontSize: 11, fontWeight: 'bold' }} numberOfLines={1}>
                                    {({ pending: 'Chờ duyệt', accepted: 'Đã nhận', in_progress: 'Đang làm', awaiting_payment: 'Chờ khách trả', payment_submitted: 'Chờ xác nhận tiền', payment_disputed: 'Tranh chấp', completed: 'Hoàn tất', rejected: 'Đã từ chối', cancelled: 'Đã hủy' }[st] || st)}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

                {/* Danh sách rút gọn */}
                {isLoading && !isRefreshing ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#007AFF" />
                    </View>
                ) : (
                    <FlatList
                        data={providerBookings}
                        keyExtractor={(item) => item.id.toString()}
                        refreshControl={
                            <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                        }
                        renderItem={({ item }) => (
                            <TouchableOpacity 
                                style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 }}
                                onPress={() => navigation.navigate('ProviderBookingDetail', { bookingId: item.id })}
                            >
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007AFF' }}>{item.service_title}</Text>
                                    <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#e63946', textTransform: 'uppercase' }}>{item.status}</Text>
                                </View>
                                
                                <Text style={{ color: '#333', marginTop: 6 }}>Khách hàng: <Text style={{ fontWeight: 'bold' }}>{item.customer_name || 'Khách lẻ'}</Text></Text>
                                <Text style={{ color: '#555', marginTop: 2 }}>Giá: {Number(item.total_price).toLocaleString()} VNĐ</Text>
                                <Text style={{ color: '#888', fontSize: 11, marginTop: 6 }}>Chạm để xem chi tiết phiên làm việc &rarr;</Text>
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            <Text style={{ textAlign: 'center', color: '#888', marginTop: 40 }}>Không có phiên làm việc nào.</Text>
                        }
                    />
                )}
            </View>
        </SafeAreaContainer>
    );
}