// import React, { useEffect } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     Alert,
//     ActivityIndicator,
//     Linking,
//     ScrollView,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import AppImage from '../../components/common/AppImage';
// import {
//     fetchBookingDetail,
//     updateBookingStatusThunk,
//     customerFinishBooking,
//     providerConfirmPayment,
//     cancelProviderBooking,
// } from '../../store/slices/bookingSlice';
// import { styles as Styles } from './Style';

// const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

// export default function ProviderBookingDetailScreen({ route, navigation }) {
//     const { bookingId } = route.params || {};
//     const dispatch = useDispatch();
//     const { currentBooking, isLoading, actionLoading } = useSelector(
//         (state) => state.booking
//     );

//     const loadDetail = () => {
//         if (bookingId) dispatch(fetchBookingDetail(bookingId));
//     };

//     useEffect(() => {
//         loadDetail();
//     }, [bookingId]);

//     const runAction = async (action, successMessage) => {
//         const result = await dispatch(action);
//         if (result.meta.requestStatus === 'fulfilled') {
//             Alert.alert('Thành công', successMessage);
//             loadDetail();
//             return;
//         }
//         Alert.alert('Không thể thực hiện', result.payload || 'Vui lòng thử lại.');
//     };

//     const handleCallCustomer = (phone) => {
//         if (!phone) {
//             Alert.alert('Thông báo', 'Khách hàng chưa cung cấp số điện thoại.');
//             return;
//         }
//         Linking.openURL(`tel:${phone}`).catch(() => {
//             Alert.alert('Lỗi', 'Không thể gọi điện trên thiết bị này.');
//         });
//     };

//     const handleAccept = () => runAction(
//         updateBookingStatusThunk({ booking_id: bookingId, status: 'accepted' }),
//         'Bạn đã chấp nhận yêu cầu. Khi bắt đầu làm dịch vụ, hãy bấm Bắt đầu.'
//     );

//     const handleStart = () => runAction(
//         updateBookingStatusThunk({ booking_id: bookingId, status: 'in_progress' }),
//         'Đã bắt đầu thực hiện dịch vụ.'
//     );

//     const handleReject = () => {
//         Alert.alert('Từ chối yêu cầu', 'Bạn có chắc chắn không nhận yêu cầu này?', [
//             { text: 'Không', style: 'cancel' },
//             {
//                 text: 'Từ chối',
//                 style: 'destructive',
//                 onPress: () => runAction(
//                     updateBookingStatusThunk({ booking_id: bookingId, status: 'rejected' }),
//                     'Đã từ chối yêu cầu.'
//                 ),
//             },
//         ]);
//     };

//     const handleCancel = () => {
//         Alert.alert('Hủy yêu cầu', 'Bạn có chắc chắn muốn hủy đơn này?', [
//             { text: 'Không', style: 'cancel' },
//             {
//                 text: 'Hủy đơn',
//                 style: 'destructive',
//                 onPress: () => runAction(
//                     cancelProviderBooking({
//                         booking_id: bookingId,
//                         reason_code: 'provider_request',
//                     }),
//                     'Đã hủy đơn.'
//                 ),
//             },
//         ]);
//     };

//     const handleComplete = () => runAction(
//         customerFinishBooking(bookingId),
//         'Đã hoàn thành công việc. Provider đã trở lại trạng thái sẵn sàng; Customer có thể thanh toán.'
//     );

//     const handleConfirmPayment = async () => {
//         const result = await dispatch(providerConfirmPayment(bookingId));
//         if (providerConfirmPayment.fulfilled.match(result)) {
//             Alert.alert('Hoàn tất', 'Đã xác nhận nhận thanh toán. Đơn đã hoàn tất.', [
//                 { text: 'OK', onPress: () => navigation.goBack() },
//             ]);
//         } else {
//             Alert.alert('Không thể xác nhận', result.payload || 'Vui lòng thử lại.');
//         }
//     };

//     if (isLoading && (!currentBooking || String(currentBooking.id) !== String(bookingId))) {
//         return (
//             <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                 <ActivityIndicator size="large" color="#007AFF" />
//             </SafeAreaContainer>
//         );
//     }

//     if (!currentBooking || String(currentBooking.id) !== String(bookingId)) {
//         return (
//             <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                 <Text>{'Không tìm thấy thông tin đơn.'}</Text>
//             </SafeAreaContainer>
//         );
//     }

//     const booking = currentBooking;

//     return (
//         <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
//             <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
//                 <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#007AFF', marginBottom: 15 }}>
//                     Chi tiết yêu cầu #{booking.id}
//                 </Text>

//                 <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15 }}>
//                     <Text style={{ fontSize: 17, fontWeight: 'bold' }}>
//                         {booking.service_title || 'Dịch vụ'}
//                     </Text>
//                     <Text style={{ fontSize: 16, color: '#e63946', fontWeight: 'bold', marginTop: 6 }}>
//                         Giá đã chốt: {money(booking.total_price)}
//                     </Text>
//                     <Text style={{ color: '#007AFF', marginTop: 7, fontWeight: 'bold' }}>
//                         Trạng thái: {booking.status}
//                     </Text>
//                     {!!booking.note && (
//                         <Text style={{ color: '#555', marginTop: 8 }}>
//                             Ghi chú: {booking.note}
//                         </Text>
//                     )}
//                 </View>

//                 <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 18 }}>
//                     <Text style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 8 }}>
//                         Thông tin Customer
//                     </Text>
//                     <Text style={{ fontWeight: '600', color: '#222' }}>
//                         {booking.customer_name || 'Customer'}
//                     </Text>
//                     <Text style={{ color: '#555', marginTop: 4 }}>
//                         {booking.customer_phone || 'Chưa cung cấp số điện thoại'}
//                     </Text>
//                     {['accepted', 'in_progress'].includes(booking.status) && (
//                         <TouchableOpacity
//                             style={{ backgroundColor: '#007AFF', padding: 12, borderRadius: 7, marginTop: 12, alignItems: 'center' }}
//                             onPress={() => handleCallCustomer(booking.customer_phone)}
//                         >
//                             <Text style={{ color: '#fff', fontWeight: 'bold' }}>Gọi Customer</Text>
//                         </TouchableOpacity>
//                     )}
//                 </View>

//                 {booking.status === 'pending' && (
//                     <View style={{ flexDirection: 'row', gap: 10 }}>
//                         <TouchableOpacity
//                             style={{ flex: 1, backgroundColor: '#28a745', padding: 14, borderRadius: 8, alignItems: 'center' }}
//                             onPress={handleAccept}
//                             disabled={actionLoading}
//                         >
//                             {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Chấp nhận</Text>}
//                         </TouchableOpacity>
//                         <TouchableOpacity
//                             style={{ flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#dc3545', padding: 14, borderRadius: 8, alignItems: 'center' }}
//                             onPress={handleReject}
//                             disabled={actionLoading}
//                         >
//                             <Text style={{ color: '#dc3545', fontWeight: 'bold' }}>Từ chối</Text>
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 {booking.status === 'accepted' && (
//                     <TouchableOpacity
//                         style={{ backgroundColor: '#007AFF', padding: 14, borderRadius: 8, alignItems: 'center' }}
//                         onPress={handleStart}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Bắt đầu thực hiện dịch vụ</Text>}
//                     </TouchableOpacity>
//                 )}

//                 {booking.status === 'in_progress' && (
//                     <TouchableOpacity
//                         style={{ backgroundColor: '#28a745', padding: 14, borderRadius: 8, alignItems: 'center' }}
//                         onPress={handleComplete}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Hoàn thành công việc</Text>}
//                     </TouchableOpacity>
//                 )}

//                 {['accepted', 'in_progress'].includes(booking.status) && (
//                     <TouchableOpacity
//                         style={{ borderWidth: 1, borderColor: '#dc3545', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 12 }}
//                         onPress={handleCancel}
//                         disabled={actionLoading}
//                     >
//                         <Text style={{ color: '#dc3545', fontWeight: 'bold' }}>Hủy đơn (cần lý do)</Text>
//                     </TouchableOpacity>
//                 )}

//                 {booking.status === 'awaiting_payment' && (
//                     <View style={{ backgroundColor: '#fff3cd', padding: 14, borderRadius: 8 }}>
//                         <Text style={{ color: '#856404', fontWeight: '600', textAlign: 'center' }}>
//                             Đã hoàn thành công việc. Đang chờ Customer gửi thông tin thanh toán.
//                         </Text>
//                     </View>
//                 )}

//                 {booking.status === 'payment_submitted' && (
//                     <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8 }}>
//                         <Text style={{ fontWeight: 'bold', color: '#333', marginBottom: 6 }}>
//                             Customer đã gửi thanh toán
//                         </Text>
//                         <Text>Phương thức: {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}</Text>
//                         <AppImage
//                             imagePath={booking.bill_image}
//                             type="booking_payment"
//                             style={{
//                                 width: '100%',
//                                 height: 220,
//                                 borderRadius: 10,
//                                 overflow: 'hidden',
//                             }}
//                             contentFit="contain"
//                         />
//                         <Text>Số tiền thực nhận: {money(booking.actual_amount)}</Text>
//                         <TouchableOpacity
//                             style={{ backgroundColor: '#28a745', padding: 13, borderRadius: 8, alignItems: 'center', marginTop: 14 }}
//                             onPress={handleConfirmPayment}
//                             disabled={actionLoading}
//                         >
//                             {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Xác nhận đã nhận tiền</Text>}
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 {booking.status === 'payment_disputed' && (
//                     <View style={{ backgroundColor: '#fdecea', padding: 14, borderRadius: 8 }}>
//                         <Text style={{ color: '#b42318', fontWeight: '600' }}>
//                             Thanh toán đang có tranh chấp. Chờ bộ phận hỗ trợ xem xét.
//                         </Text>
//                     </View>
//                 )}
//             </ScrollView>
//         </SafeAreaContainer>
//     );
// }



import React, { useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Linking,
    ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import AppImage from '../../components/common/AppImage';
import {
    fetchBookingDetail,
    updateBookingStatusThunk,
    customerFinishBooking,
    providerConfirmPayment,
    cancelProviderBooking,
} from '../../store/slices/bookingSlice';
import { styles as Styles, COLORS } from './Style';

const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

export default function ProviderBookingDetailScreen({ route, navigation }) {
    const { bookingId } = route.params || {};
    const dispatch = useDispatch();
    const { currentBooking, isLoading, actionLoading } = useSelector(
        (state) => state.booking
    );

    const loadDetail = () => {
        if (bookingId) dispatch(fetchBookingDetail(bookingId));
    };

    useEffect(() => {
        loadDetail();
    }, [bookingId]);

    const runAction = async (action, successMessage) => {
        const result = await dispatch(action);
        if (result.meta.requestStatus === 'fulfilled') {
            Alert.alert('Thành công', successMessage);
            loadDetail();
            return;
        }
        Alert.alert('Không thể thực hiện', result.payload || 'Vui lòng thử lại.');
    };

    const handleCallCustomer = (phone) => {
        if (!phone) {
            Alert.alert('Thông báo', 'Khách hàng chưa cung cấp số điện thoại.');
            return;
        }
        Linking.openURL(`tel:${phone}`).catch(() => {
            Alert.alert('Lỗi', 'Không thể gọi điện trên thiết bị này.');
        });
    };

    const handleAccept = () => runAction(
        updateBookingStatusThunk({ booking_id: bookingId, status: 'accepted' }),
        'Bạn đã chấp nhận yêu cầu. Khi bắt đầu làm dịch vụ, hãy bấm Bắt đầu.'
    );

    const handleStart = () => runAction(
        updateBookingStatusThunk({ booking_id: bookingId, status: 'in_progress' }),
        'Đã bắt đầu thực hiện dịch vụ.'
    );

    const handleReject = () => {
        Alert.alert('Từ chối yêu cầu', 'Bạn có chắc chắn không nhận yêu cầu này?', [
            { text: 'Không', style: 'cancel' },
            {
                text: 'Từ chối',
                style: 'destructive',
                onPress: () => runAction(
                    updateBookingStatusThunk({ booking_id: bookingId, status: 'rejected' }),
                    'Đã từ chối yêu cầu.'
                ),
            },
        ]);
    };

    const handleCancel = () => {
        Alert.alert('Hủy yêu cầu', 'Bạn có chắc chắn muốn hủy đơn này?', [
            { text: 'Không', style: 'cancel' },
            {
                text: 'Hủy đơn',
                style: 'destructive',
                onPress: () => runAction(
                    cancelProviderBooking({
                        booking_id: bookingId,
                        reason_code: 'provider_request',
                    }),
                    'Đã hủy đơn.'
                ),
            },
        ]);
    };

    const handleComplete = () => runAction(
        customerFinishBooking(bookingId),
        'Đã hoàn thành công việc. Provider đã trở lại trạng thái sẵn sàng; Customer có thể thanh toán.'
    );

    const handleConfirmPayment = async () => {
        const result = await dispatch(providerConfirmPayment(bookingId));
        if (providerConfirmPayment.fulfilled.match(result)) {
            Alert.alert('Hoàn tất', 'Đã xác nhận nhận thanh toán. Đơn đã hoàn tất.', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } else {
            Alert.alert('Không thể xác nhận', result.payload || 'Vui lòng thử lại.');
        }
    };

    if (isLoading && (!currentBooking || String(currentBooking.id) !== String(bookingId))) {
        return (
            <SafeAreaContainer style={Styles.centeredContainer}>
                <ActivityIndicator size="large" color={COLORS.blue} />
            </SafeAreaContainer>
        );
    }

    if (!currentBooking || String(currentBooking.id) !== String(bookingId)) {
        return (
            <SafeAreaContainer style={Styles.centeredContainer}>
                <Text>{'Không tìm thấy thông tin đơn.'}</Text>
            </SafeAreaContainer>
        );
    }

    const booking = currentBooking;

    return (
        <SafeAreaContainer style={Styles.screenContainer}>
            <ScrollView contentContainerStyle={Styles.scrollContent}>
                <Text style={Styles.headerTitle}>
                    Chi tiết yêu cầu #{booking.id}
                </Text>

                <View style={Styles.card}>
                    <Text style={Styles.serviceTitle}>
                        {booking.service_title || 'Dịch vụ'}
                    </Text>
                    <Text style={Styles.priceText}>
                        Giá đã chốt: {money(booking.total_price)}
                    </Text>
                    <Text style={Styles.statusText}>
                        Trạng thái: {booking.status}
                    </Text>
                    {!!booking.note && (
                        <Text style={Styles.noteText}>
                            Ghi chú: {booking.note}
                        </Text>
                    )}
                </View>

                <View style={Styles.customerCard}>
                    <Text style={Styles.sectionTitle}>
                        Thông tin Customer
                    </Text>
                    <Text style={Styles.customerNameText}>
                        {booking.customer_name || 'Customer'}
                    </Text>
                    <Text style={Styles.customerPhoneText}>
                        {booking.customer_phone || 'Chưa cung cấp số điện thoại'}
                    </Text>
                    {['accepted', 'in_progress'].includes(booking.status) && (
                        <TouchableOpacity
                            style={Styles.callButton}
                            onPress={() => handleCallCustomer(booking.customer_phone)}
                        >
                            <Text style={Styles.primaryButtonText}>Gọi Customer</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {booking.status === 'pending' && (
                    <View style={Styles.actionRow}>
                        <TouchableOpacity
                            style={Styles.acceptButton}
                            onPress={handleAccept}
                            disabled={actionLoading}
                        >
                            {actionLoading ? (
                                <ActivityIndicator color={COLORS.white} />
                            ) : (
                                <Text style={Styles.primaryButtonText}>Chấp nhận</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={Styles.rejectButton}
                            onPress={handleReject}
                            disabled={actionLoading}
                        >
                            <Text style={Styles.rejectButtonText}>Từ chối</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {booking.status === 'accepted' && (
                    <TouchableOpacity
                        style={Styles.startButton}
                        onPress={handleStart}
                        disabled={actionLoading}
                    >
                        {actionLoading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={Styles.primaryButtonText}>Bắt đầu thực hiện dịch vụ</Text>
                        )}
                    </TouchableOpacity>
                )}

                {booking.status === 'in_progress' && (
                    <TouchableOpacity
                        style={Styles.completeButton}
                        onPress={handleComplete}
                        disabled={actionLoading}
                    >
                        {actionLoading ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={Styles.primaryButtonText}>Hoàn thành công việc</Text>
                        )}
                    </TouchableOpacity>
                )}

                {['accepted', 'in_progress'].includes(booking.status) && (
                    <TouchableOpacity
                        style={Styles.cancelButton}
                        onPress={handleCancel}
                        disabled={actionLoading}
                    >
                        <Text style={Styles.cancelButtonText}>Hủy đơn (cần lý do)</Text>
                    </TouchableOpacity>
                )}

                {booking.status === 'awaiting_payment' && (
                    <View style={Styles.awaitingPaymentBox}>
                        <Text style={Styles.awaitingPaymentText}>
                            Đã hoàn thành công việc. Đang chờ Customer gửi thông tin thanh toán.
                        </Text>
                    </View>
                )}

                {booking.status === 'payment_submitted' && (
                    <View style={Styles.paymentSubmittedCard}>
                        <Text style={Styles.paymentSubmittedTitle}>
                            Customer đã gửi thanh toán
                        </Text>
                        <Text>Phương thức: {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}</Text>
                        <AppImage
                            imagePath={booking.bill_image}
                            type="booking_payment"
                            style={Styles.billImage}
                            contentFit="contain"
                        />
                        <Text>Số tiền thực nhận: {money(booking.actual_amount)}</Text>
                        <TouchableOpacity
                            style={Styles.confirmPaymentButton}
                            onPress={handleConfirmPayment}
                            disabled={actionLoading}
                        >
                            {actionLoading ? (
                                <ActivityIndicator color={COLORS.white} />
                            ) : (
                                <Text style={Styles.primaryButtonText}>Xác nhận đã nhận tiền</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

                {booking.status === 'payment_disputed' && (
                    <View style={Styles.disputedBox}>
                        <Text style={Styles.disputedText}>
                            Thanh toán đang có tranh chấp. Chờ bộ phận hỗ trợ xem xét.
                        </Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}