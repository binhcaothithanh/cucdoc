


// import React, { useCallback, useEffect, useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     Alert,
//     ActivityIndicator,
//     Linking,
//     ScrollView,
//     RefreshControl,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { ArrowLeft, Phone } from 'lucide-react-native';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import AppImage from '../../components/common/AppImage';
// import ServiceInfoCard from '../../components/zones/service/ServiceInfoCard';
// import UserInfoCard from '../../components/zones/user/UserInfoCard';
// import {
//     fetchBookingDetail,
//     updateBookingStatusThunk,
//     customerFinishBooking,
//     providerConfirmPayment,
//     cancelProviderBooking,
// } from '../../store/slices/bookingSlice';
// import { styles as Styles, COLORS } from './Style';

// const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

// const STATUS_LABELS = {
//     pending: 'Chờ phản hồi',
//     accepted: 'Đã chấp nhận',
//     in_progress: 'Đang thực hiện',
//     awaiting_payment: 'Chờ khách thanh toán',
//     payment_submitted: 'Khách đã gửi thanh toán',
//     payment_disputed: 'Thanh toán đang tranh chấp',
//     completed: 'Hoàn tất',
//     rejected: 'Đã từ chối',
//     cancelled: 'Đã hủy',
// };

// const getStatusBadgeStyle = (status) => {
//     switch (status) {
//         case 'pending':
//             return { container: Styles.badgePending, text: Styles.badgePendingText };
//         case 'accepted':
//         case 'in_progress':
//             return { container: Styles.badgeActive, text: Styles.badgeActiveText };
//         case 'awaiting_payment':
//         case 'payment_submitted':
//             return { container: Styles.badgePayment, text: Styles.badgePaymentText };
//         case 'completed':
//             return { container: Styles.badgeCompleted, text: Styles.badgeCompletedText };
//         case 'payment_disputed':
//             return { container: Styles.badgeDisputed, text: Styles.badgeDisputedText };
//         default:
//             return { container: Styles.badgeMuted, text: Styles.badgeMutedText };
//     }
// };

// export default function ProviderBookingDetailScreen({ route, navigation }) {
//     const { bookingId } = route.params || {};
//     const dispatch = useDispatch();
//     const { currentBooking, isLoading, actionLoading } = useSelector(
//         (state) => state.booking
//     );

//     const [isRefreshing, setIsRefreshing] = useState(false);

//     const loadDetail = useCallback(() => {
//         if (bookingId) {
//             return dispatch(fetchBookingDetail(bookingId));
//         }
//         return Promise.resolve();
//     }, [dispatch, bookingId]);

//     useEffect(() => {
//         loadDetail();
//     }, [loadDetail]);

//     const handleRefresh = async () => {
//         setIsRefreshing(true);
//         await loadDetail();
//         setIsRefreshing(false);
//     };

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

//     const handleAccept = () =>
//         runAction(
//             updateBookingStatusThunk({ booking_id: bookingId, status: 'accepted' }),
//             'Bạn đã chấp nhận yêu cầu. Khi bắt đầu làm dịch vụ, hãy bấm Bắt đầu.'
//         );

//     const handleStart = () =>
//         runAction(
//             updateBookingStatusThunk({ booking_id: bookingId, status: 'in_progress' }),
//             'Đã bắt đầu thực hiện dịch vụ.'
//         );

//     const handleReject = () => {
//         Alert.alert('Từ chối yêu cầu', 'Bạn có chắc chắn không nhận yêu cầu này?', [
//             { text: 'Không', style: 'cancel' },
//             {
//                 text: 'Từ chối',
//                 style: 'destructive',
//                 onPress: () =>
//                     runAction(
//                         updateBookingStatusThunk({ booking_id: bookingId, status: 'rejected' }),
//                         'Đã từ chối yêu cầu.'
//                     ),
//             },
//         ]);
//     };

//     const handleCancel = () => {
//         Alert.alert('Hủy yêu cầu', 'Bạn có chắc chắn muốn hủy đơn này?', [
//             { text: 'Không', style: 'cancel' },
//             {
//                 text: 'Hủy đơn',
//                 style: 'destructive',
//                 onPress: () =>
//                     runAction(
//                         cancelProviderBooking({
//                             booking_id: bookingId,
//                             reason_code: 'provider_request',
//                         }),
//                         'Đã hủy đơn.'
//                     ),
//             },
//         ]);
//     };

//     const handleComplete = () =>
//         runAction(
//             customerFinishBooking(bookingId),
//             'Đã hoàn thành công việc. Trạng thái của bạn đã trở lại sẵn sàng; khách hàng có thể tiến hành thanh toán.'
//         );

//     const handleConfirmPayment = async () => {
//         const result = await dispatch(providerConfirmPayment(bookingId));
//         if (providerConfirmPayment.fulfilled.match(result)) {
//             Alert.alert('Hoàn tất', 'Đã xác nhận nhận thanh toán. Đơn đã hoàn tất.', [
//                 { text: 'OK', onPress: () => loadDetail() },
//             ]);
//         } else {
//             Alert.alert('Không thể xác nhận', result.payload || 'Vui lòng thử lại.');
//         }
//     };

//     if (isLoading && !isRefreshing && (!currentBooking || String(currentBooking.id) !== String(bookingId))) {
//         return (
//             <SafeAreaContainer style={Styles.centeredContainer}>
//                 <ActivityIndicator size="large" color={COLORS.blue} />
//             </SafeAreaContainer>
//         );
//     }

//     if (!currentBooking || String(currentBooking.id) !== String(bookingId)) {
//         return (
//             <SafeAreaContainer style={Styles.centeredContainer}>
//                 <Text style={Styles.emptyListText}>Không tìm thấy thông tin đơn dịch vụ.</Text>
//                 <TouchableOpacity style={Styles.backFallbackButton} onPress={() => navigation.goBack()}>
//                     <Text style={Styles.primaryButtonText}>Quay lại</Text>
//                 </TouchableOpacity>
//             </SafeAreaContainer>
//         );
//     }

//     const booking = currentBooking;
//     const badgeStyle = getStatusBadgeStyle(booking.status);
//     const hasSubmittedPaymentInfo =
//         ['payment_submitted', 'completed', 'payment_disputed'].includes(booking.status) &&
//         (booking.actual_amount || booking.bill_image || booking.payment_method);

//     return (
//         <SafeAreaContainer style={Styles.screenContainer}>
//             {/* Top Header đồng nhất */}
//             <View style={Styles.detailTopBar}>
//                 <TouchableOpacity
//                     style={Styles.detailBackButton}
//                     onPress={() => navigation.goBack()}
//                     activeOpacity={0.75}
//                 >
//                     <ArrowLeft size={20} color={COLORS.text} />
//                 </TouchableOpacity>

//                 <Text style={Styles.detailTopTitle}>Chi tiết đơn #{booking.id}</Text>

//                 <View style={[Styles.statusBadge, badgeStyle.container]}>
//                     <Text style={[Styles.statusBadgeText, badgeStyle.text]}>
//                         {STATUS_LABELS[booking.status] || booking.status}
//                     </Text>
//                 </View>
//             </View>

//             <ScrollView
//                 contentContainerStyle={Styles.scrollContent}
//                 showsVerticalScrollIndicator={false}
//                 refreshControl={
//                     <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
//                 }
//             >
//                 {/* 1. Card Dịch vụ đứng độc lập (không lồng trong card khác) */}
//                 <ServiceInfoCard
//                     service_information={{
//                         title: booking.service_title,
//                         price: booking.total_price,
//                         description: booking.service_description,
//                         image: booking.service_image,
//                     }}
//                     priceLabel="Giá dịch vụ"
//                     showCreatedAt={false}
//                 />

//                 {/* 2. Thông tin đơn đặt */}
//                 <View style={Styles.card}>
//                     <Text style={Styles.sectionTitle}>Thông tin đặt lịch</Text>

//                     {!!booking.created_at && (
//                         <View style={Styles.infoRow}>
//                             <Text style={Styles.infoLabel}>Thời gian đặt</Text>
//                             <Text style={Styles.infoValue}>{booking.created_at}</Text>
//                         </View>
//                     )}

//                     <View style={Styles.infoRow}>
//                         <Text style={Styles.infoLabel}>Ghi chú của khách</Text>
//                         <Text style={{ color: COLORS.danger }}>
//                             {booking.note ? booking.note : 'Không có ghi chú'}
//                         </Text>
//                     </View>

//                     {/* 3. Thông tin khách hàng (UserInfoCard đứng độc lập + nút gọi) */}
//                     {/* <Text style={Styles.outsideSectionTitle}>Thông tin khách hàng</Text> */}
//                     <View style={Styles.userActionRow}>
//                         <View style={Styles.userCardFlex}>
//                             <UserInfoCard
//                                 user_information={{
//                                     id: booking.customer_id,
//                                     full_name: booking.customer_name,
//                                     avatar: booking.customer_avatar,
//                                 }}
//                                 onPress={() =>
//                                     navigation.navigate('PublicProfile', {
//                                         userId: booking.customer_id,
//                                     })
//                                 }
//                             />
//                         </View>

//                         {['accepted', 'in_progress'].includes(booking.status) && !!booking.customer_phone && (
//                             <TouchableOpacity
//                                 style={Styles.callSquareButton}
//                                 onPress={() => handleCallCustomer(booking.customer_phone)}
//                                 activeOpacity={0.8}
//                                 accessibilityLabel="Gọi khách hàng"
//                             >
//                                 <Phone size={20} color={COLORS.white} />
//                             </TouchableOpacity>
//                         )}
//                     </View>

//                 </View>

//                 {/* 3. Thông tin khách hàng (UserInfoCard đứng độc lập + nút gọi) */}
//                 {/* <Text style={Styles.outsideSectionTitle}>Thông tin khách hàng</Text>
//                 <View style={Styles.userActionRow}>
//                     <View style={Styles.userCardFlex}>
//                         <UserInfoCard
//                             user_information={{
//                                 id: booking.customer_id,
//                                 full_name: booking.customer_name,
//                                 avatar: booking.customer_avatar,
//                             }}
//                             onPress={() =>
//                                 navigation.navigate('PublicProfile', {
//                                     userId: booking.customer_id,
//                                 })
//                             }
//                         />
//                     </View>

//                     {['accepted', 'in_progress'].includes(booking.status) && !!booking.customer_phone && (
//                         <TouchableOpacity
//                             style={Styles.callSquareButton}
//                             onPress={() => handleCallCustomer(booking.customer_phone)}
//                             activeOpacity={0.8}
//                             accessibilityLabel="Gọi khách hàng"
//                         >
//                             <Phone size={20} color={COLORS.white} />
//                         </TouchableOpacity>
//                     )}
//                 </View> */}

//                 {/* 4. Các nút hành động theo trạng thái */}
//                 {booking.status === 'pending' && (
//                     <View style={Styles.actionRow}>
//                         <TouchableOpacity
//                             style={Styles.acceptButton}
//                             onPress={handleAccept}
//                             disabled={actionLoading}
//                         >
//                             {actionLoading ? (
//                                 <ActivityIndicator color={COLORS.white} />
//                             ) : (
//                                 <Text style={Styles.primaryButtonText}>Chấp nhận</Text>
//                             )}
//                         </TouchableOpacity>
//                         <TouchableOpacity
//                             style={Styles.rejectButton}
//                             onPress={handleReject}
//                             disabled={actionLoading}
//                         >
//                             <Text style={Styles.rejectButtonText}>Từ chối</Text>
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 {booking.status === 'accepted' && (
//                     <TouchableOpacity
//                         style={Styles.startButton}
//                         onPress={handleStart}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? (
//                             <ActivityIndicator color={COLORS.white} />
//                         ) : (
//                             <Text style={Styles.primaryButtonText}>Bắt đầu thực hiện dịch vụ</Text>
//                         )}
//                     </TouchableOpacity>
//                 )}

//                 {booking.status === 'in_progress' && (
//                     <TouchableOpacity
//                         style={Styles.completeButton}
//                         onPress={handleComplete}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? (
//                             <ActivityIndicator color={COLORS.white} />
//                         ) : (
//                             <Text style={Styles.primaryButtonText}>Hoàn thành công việc</Text>
//                         )}
//                     </TouchableOpacity>
//                 )}

//                 {['accepted', 'in_progress'].includes(booking.status) && (
//                     <TouchableOpacity
//                         style={Styles.cancelButton}
//                         onPress={handleCancel}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? (
//                             <ActivityIndicator color={COLORS.danger} />
//                         ) : (
//                             <Text style={Styles.cancelButtonText}>Hủy đơn</Text>
//                         )}
//                     </TouchableOpacity>
//                 )}

//                 {booking.status === 'awaiting_payment' && (
//                     <View style={Styles.awaitingPaymentBox}>
//                         <Text style={Styles.awaitingPaymentText}>
//                             Đã hoàn thành công việc. Đang chờ khách hàng gửi thông tin thanh toán.
//                         </Text>
//                     </View>
//                 )}

//                 {booking.status === 'payment_disputed' && (
//                     <View style={Styles.disputedBox}>
//                         <Text style={Styles.disputedText}>
//                             Thanh toán đang có tranh chấp. Bộ phận hỗ trợ đang xem xét giao dịch này.
//                         </Text>
//                     </View>
//                 )}

//                 {booking.status === 'completed' && (
//                     <View style={Styles.completedBannerBox}>
//                         <Text style={Styles.completedBannerText}>
//                             Giao dịch đã hoàn tất và thanh toán đã được xác nhận.
//                         </Text>
//                     </View>
//                 )}

//                 {['rejected', 'cancelled'].includes(booking.status) && (
//                     <View style={Styles.mutedBannerBox}>
//                         <Text style={Styles.mutedBannerText}>
//                             {booking.status === 'rejected'
//                                 ? 'Bạn đã từ chối yêu cầu dịch vụ này.'
//                                 : 'Đơn dịch vụ này đã bị hủy.'}
//                         </Text>
//                         {!!booking.cancel_reason && (
//                             <Text style={Styles.noteText}>Lý do: {booking.cancel_reason}</Text>
//                         )}
//                     </View>
//                 )}

//                 {/* 5. Biên lai & thông tin thanh toán */}
//                 {hasSubmittedPaymentInfo && (
//                     <View style={Styles.paymentReceiptCard}>
//                         <Text style={Styles.sectionTitle}>Thông tin thanh toán từ khách hàng</Text>
//                         <Text style={Styles.receiptDetailText}>
//                             Phương thức:{' '}
//                             {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}
//                         </Text>
//                         {booking.actual_amount != null && (
//                             <Text style={Styles.receiptDetailText}>
//                                 Số tiền thực nhận: {money(booking.actual_amount)}
//                             </Text>
//                         )}
//                         {!!booking.payment_note && (
//                             <Text style={Styles.receiptDetailText}>
//                                 Ghi chú thanh toán: {booking.payment_note}
//                             </Text>
//                         )}
//                         {!!booking.bill_image && (
//                             <View style={Styles.billPreviewContainer}>
//                                 <AppImage
//                                     imagePath={booking.bill_image}
//                                     type="booking_payment"
//                                     style={Styles.billImage}
//                                     contentFit="contain"
//                                 />
//                             </View>
//                         )}

//                         {booking.status === 'payment_submitted' && (
//                             <TouchableOpacity
//                                 style={Styles.confirmPaymentButton}
//                                 onPress={handleConfirmPayment}
//                                 disabled={actionLoading}
//                             >
//                                 {actionLoading ? (
//                                     <ActivityIndicator color={COLORS.white} />
//                                 ) : (
//                                     <Text style={Styles.primaryButtonText}>Xác nhận đã nhận tiền</Text>
//                                 )}
//                             </TouchableOpacity>
//                         )}
//                     </View>
//                 )}
//             </ScrollView>
//         </SafeAreaContainer>
//     );
// }


import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Linking,
    ScrollView,
    RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Phone } from 'lucide-react-native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import AppImage from '../../components/common/AppImage';
import ServiceInfoCard from '../../components/zones/service/ServiceInfoCard';
import UserAccountZone from '../../components/zones/user/UserAccountZone';
import {
    fetchBookingDetail,
    updateBookingStatusThunk,
    customerFinishBooking,
    providerConfirmPayment,
    cancelProviderBooking,
} from '../../store/slices/bookingSlice';
import { styles as Styles, COLORS } from './Style';

const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

const STATUS_LABELS = {
    pending: 'Chờ phản hồi',
    accepted: 'Đã chấp nhận',
    in_progress: 'Đang thực hiện',
    awaiting_payment: 'Chờ khách thanh toán',
    payment_submitted: 'Khách đã gửi thanh toán',
    payment_disputed: 'Thanh toán đang tranh chấp',
    completed: 'Hoàn tất',
    rejected: 'Đã từ chối',
    cancelled: 'Đã hủy',
};

const getStatusBadgeStyle = (status) => {
    switch (status) {
        case 'pending':
            return { container: Styles.badgePending, text: Styles.badgePendingText };
        case 'accepted':
        case 'in_progress':
            return { container: Styles.badgeActive, text: Styles.badgeActiveText };
        case 'awaiting_payment':
        case 'payment_submitted':
            return { container: Styles.badgePayment, text: Styles.badgePaymentText };
        case 'completed':
            return { container: Styles.badgeCompleted, text: Styles.badgeCompletedText };
        case 'payment_disputed':
            return { container: Styles.badgeDisputed, text: Styles.badgeDisputedText };
        default:
            return { container: Styles.badgeMuted, text: Styles.badgeMutedText };
    }
};

export default function ProviderBookingDetailScreen({ route, navigation }) {
    const { bookingId } = route.params || {};
    const dispatch = useDispatch();
    const { currentBooking, isLoading, actionLoading } = useSelector(
        (state) => state.booking
    );

    const [isRefreshing, setIsRefreshing] = useState(false);

    const loadDetail = useCallback(() => {
        if (bookingId) {
            return dispatch(fetchBookingDetail(bookingId));
        }
        return Promise.resolve();
    }, [dispatch, bookingId]);

    useEffect(() => {
        loadDetail();
    }, [loadDetail]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await loadDetail();
        setIsRefreshing(false);
    };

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

    const handleAccept = () =>
        runAction(
            updateBookingStatusThunk({ booking_id: bookingId, status: 'accepted' }),
            'Bạn đã chấp nhận yêu cầu. Khi bắt đầu làm dịch vụ, hãy bấm Bắt đầu.'
        );

    const handleStart = () =>
        runAction(
            updateBookingStatusThunk({ booking_id: bookingId, status: 'in_progress' }),
            'Đã bắt đầu thực hiện dịch vụ.'
        );

    const handleReject = () => {
        Alert.alert('Từ chối yêu cầu', 'Bạn có chắc chắn không nhận yêu cầu này?', [
            { text: 'Không', style: 'cancel' },
            {
                text: 'Từ chối',
                style: 'destructive',
                onPress: () =>
                    runAction(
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
                onPress: () =>
                    runAction(
                        cancelProviderBooking({
                            booking_id: bookingId,
                            reason_code: 'provider_request',
                        }),
                        'Đã hủy đơn.'
                    ),
            },
        ]);
    };

    const handleComplete = () =>
        runAction(
            customerFinishBooking(bookingId),
            'Đã hoàn thành công việc. Trạng thái của bạn đã trở lại sẵn sàng; khách hàng có thể tiến hành thanh toán.'
        );

    const handleConfirmPayment = async () => {
        const result = await dispatch(providerConfirmPayment(bookingId));
        if (providerConfirmPayment.fulfilled.match(result)) {
            Alert.alert('Hoàn tất', 'Đã xác nhận nhận thanh toán. Đơn đã hoàn tất.', [
                { text: 'OK', onPress: () => loadDetail() },
            ]);
        } else {
            Alert.alert('Không thể xác nhận', result.payload || 'Vui lòng thử lại.');
        }
    };

    if (isLoading && !isRefreshing && (!currentBooking || String(currentBooking.id) !== String(bookingId))) {
        return (
            <SafeAreaContainer style={Styles.centeredContainer}>
                <ActivityIndicator size="large" color={COLORS.blue} />
            </SafeAreaContainer>
        );
    }

    if (!currentBooking || String(currentBooking.id) !== String(bookingId)) {
        return (
            <SafeAreaContainer style={Styles.centeredContainer}>
                <Text style={Styles.emptyListText}>Không tìm thấy thông tin đơn dịch vụ.</Text>
                <TouchableOpacity style={Styles.backFallbackButton} onPress={() => navigation.goBack()}>
                    <Text style={Styles.primaryButtonText}>Quay lại</Text>
                </TouchableOpacity>
            </SafeAreaContainer>
        );
    }

    const booking = currentBooking;
    const badgeStyle = getStatusBadgeStyle(booking.status);
    const hasSubmittedPaymentInfo =
        ['payment_submitted', 'completed', 'payment_disputed'].includes(booking.status) &&
        (booking.actual_amount || booking.bill_image || booking.payment_method);

    return (
        <SafeAreaContainer style={Styles.screenContainer}>
            {/* Top Header đồng nhất */}
            <View style={Styles.detailTopBar}>
                <TouchableOpacity
                    style={Styles.detailBackButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.75}
                >
                    <ArrowLeft size={20} color={COLORS.text} />
                </TouchableOpacity>

                <Text style={Styles.detailTopTitle}>Chi tiết đơn #{booking.id}</Text>

                <View style={[Styles.statusBadge, badgeStyle.container]}>
                    <Text style={[Styles.statusBadgeText, badgeStyle.text]}>
                        {STATUS_LABELS[booking.status] || booking.status}
                    </Text>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={Styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                }
            >
                {/* 1. Card Dịch vụ */}
                <ServiceInfoCard
                    service_information={{
                        title: booking.service_title,
                        price: booking.total_price,
                        description: booking.service_description,
                        image: booking.service_image,
                    }}
                    priceLabel="Giá dịch vụ"
                    showCreatedAt={false}
                />

                {/* 2. Thông tin đơn đặt */}
                <View style={Styles.card}>
                    <Text style={Styles.sectionTitle}>Thông tin đặt lịch</Text>

                    {!!booking.created_at && (
                        <View style={Styles.infoRow}>
                            <Text style={Styles.infoLabel}>Thời gian đặt</Text>
                            <Text style={Styles.infoValue}>{booking.created_at}</Text>
                        </View>
                    )}

                    <View style={Styles.infoRow}>
                        <Text style={Styles.infoLabel}>Ghi chú của khách</Text>
                        <Text style={Styles.noteDangerText}>
                            {booking.note ? booking.note : 'Không có ghi chú'}
                        </Text>
                    </View>
                </View>

                {/* 3. Thông tin khách hàng dùng UserAccountZone */}
                <Text style={Styles.outsideSectionTitle}>Thông tin khách hàng</Text>
                <View style={Styles.userActionRow}>
                    <View style={Styles.userCardFlex}>
                        <UserAccountZone
                            user_information={{
                                id: booking.customer_id,
                                full_name: booking.customer_name,
                                avatar: booking.customer_avatar,
                                rating: booking.customer_rating,
                            }}
                            showChevron
                        />
                    </View>

                    {['accepted', 'in_progress'].includes(booking.status) && !!booking.customer_phone && (
                        <TouchableOpacity
                            style={Styles.callSquareButton}
                            onPress={() => handleCallCustomer(booking.customer_phone)}
                            activeOpacity={0.8}
                            accessibilityLabel="Gọi khách hàng"
                        >
                            <Phone size={20} color={COLORS.white} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* 4. Các nút hành động theo trạng thái */}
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
                        {actionLoading ? (
                            <ActivityIndicator color={COLORS.danger} />
                        ) : (
                            <Text style={Styles.cancelButtonText}>Hủy đơn</Text>
                        )}
                    </TouchableOpacity>
                )}

                {booking.status === 'awaiting_payment' && (
                    <View style={Styles.awaitingPaymentBox}>
                        <Text style={Styles.awaitingPaymentText}>
                            Đã hoàn thành công việc. Đang chờ khách hàng gửi thông tin thanh toán.
                        </Text>
                    </View>
                )}

                {booking.status === 'payment_disputed' && (
                    <View style={Styles.disputedBox}>
                        <Text style={Styles.disputedText}>
                            Thanh toán đang có tranh chấp. Bộ phận hỗ trợ đang xem xét giao dịch này.
                        </Text>
                    </View>
                )}

                {booking.status === 'completed' && (
                    <View style={Styles.completedBannerBox}>
                        <Text style={Styles.completedBannerText}>
                            Giao dịch đã hoàn tất và thanh toán đã được xác nhận.
                        </Text>
                    </View>
                )}

                {['rejected', 'cancelled'].includes(booking.status) && (
                    <View style={Styles.mutedBannerBox}>
                        <Text style={Styles.mutedBannerText}>
                            {booking.status === 'rejected'
                                ? 'Bạn đã từ chối yêu cầu dịch vụ này.'
                                : 'Đơn dịch vụ này đã bị hủy.'}
                        </Text>
                        {!!booking.cancel_reason && (
                            <Text style={Styles.noteText}>Lý do: {booking.cancel_reason}</Text>
                        )}
                    </View>
                )}

                {/* 5. Biên lai & thông tin thanh toán */}
                {hasSubmittedPaymentInfo && (
                    <View style={Styles.paymentReceiptCard}>
                        <Text style={Styles.sectionTitle}>Thông tin thanh toán từ khách hàng</Text>
                        <Text style={Styles.receiptDetailText}>
                            Phương thức:{' '}
                            {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}
                        </Text>
                        {booking.actual_amount != null && (
                            <Text style={Styles.receiptDetailText}>
                                Số tiền thực nhận: {money(booking.actual_amount)}
                            </Text>
                        )}
                        {!!booking.payment_note && (
                            <Text style={Styles.receiptDetailText}>
                                Ghi chú thanh toán: {booking.payment_note}
                            </Text>
                        )}
                        {!!booking.bill_image && (
                            <View style={Styles.billPreviewContainer}>
                                <AppImage
                                    imagePath={booking.bill_image}
                                    type="booking_payment"
                                    style={Styles.billImage}
                                    contentFit="contain"
                                />
                            </View>
                        )}

                        {booking.status === 'payment_submitted' && (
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
                        )}
                    </View>
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}