// import React, { useCallback, useEffect, useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     Alert,
//     ActivityIndicator,
//     Linking,
//     ScrollView,
//     Modal,
//     TextInput,
//     RefreshControl,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import AppImage from '../../components/common/AppImage';
// import useAppImagePicker from '../../hooks/useAppImagePicker';
// import {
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

// const getStatusStyle = (status) => {
//     switch (status) {
//         case 'pending':
//             return Styles.statusPending;
//         case 'accepted':
//         case 'in_progress':
//             return Styles.statusActive;
//         case 'awaiting_payment':
//         case 'payment_submitted':
//             return Styles.statusPayment;
//         case 'completed':
//             return Styles.statusCompleted;
//         case 'rejected':
//         case 'cancelled':
//             return Styles.statusMuted;
//         case 'payment_disputed':
//             return Styles.statusDisputed;
//         default:
//             return Styles.statusCompleted;
//     }
// };

// export default function CustomerBookingDetailScreen({ route, navigation }) {
//     const { bookingId } = route.params || {};
//     const dispatch = useDispatch();
//     const { currentBooking, isLoading, actionLoading } = useSelector(
//         (state) => state.booking
//     );

//     const [isRefreshing, setIsRefreshing] = useState(false);
//     const [showPaymentModal, setShowPaymentModal] = useState(false);
//     const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
//     const [actualAmount, setActualAmount] = useState('');
//     const [paymentNote, setPaymentNote] = useState('');

//     const {
//         imageUri: billImage,
//         setImageUri: setBillImage,
//         pickImage,
//         isPicking,
//     } = useAppImagePicker({
//         allowsEditing: false,
//         quality: 0.9,
//         selectionLimit: 1,
//     });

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

//     const handleCallProvider = (phone) => {
//         if (!phone) {
//             Alert.alert('Thông báo', 'Provider chưa cung cấp số điện thoại.');
//             return;
//         }
//         Linking.openURL(`tel:${phone}`).catch(() => {
//             Alert.alert('Lỗi', 'Không thể gọi điện trên thiết bị này.');
//         });
//     };

//     const handleCancel = () => {
//         Alert.alert(
//             'Xác nhận hủy đơn',
//             'Bạn có chắc chắn muốn hủy yêu cầu dịch vụ này không?',
//             [
//                 { text: 'Không', style: 'cancel' },
//                 {
//                     text: 'Đồng ý hủy',
//                     style: 'destructive',
//                     onPress: async () => {
//                         const result = await dispatch(
//                             cancelCustomerBooking({
//                                 booking_id: bookingId,
//                                 reason_code: 'customer_request',
//                             })
//                         );
//                         if (cancelCustomerBooking.fulfilled.match(result)) {
//                             Alert.alert('Thành công', 'Đã hủy đơn.');
//                             loadDetail();
//                         } else {
//                             Alert.alert(
//                                 'Không thể hủy',
//                                 result.payload || 'Đơn không thể hủy ở trạng thái hiện tại.'
//                             );
//                         }
//                     },
//                 },
//             ]
//         );
//     };

//     const handleOpenPaymentModal = () => {
//         setPaymentMethod('bank_transfer');
//         setActualAmount(String(booking?.total_price || ''));
//         setPaymentNote('');
//         setBillImage(null);
//         setShowPaymentModal(true);
//     };

//     const handleSubmitPayment = async () => {
//         const amount = Number(actualAmount);
//         if (!Number.isFinite(amount) || amount <= 0) {
//             Alert.alert('Số tiền không hợp lệ', 'Vui lòng nhập số tiền đã thanh toán.');
//             return;
//         }

//         const result = await dispatch(
//             submitCustomerPayment({
//                 booking_id: booking.id,
//                 payment_method: paymentMethod,
//                 actual_amount: amount,
//                 note: paymentNote.trim(),
//                 bill_image: billImage,
//             })
//         );

//         if (submitCustomerPayment.fulfilled.match(result)) {
//             setShowPaymentModal(false);
//             setBillImage(null);
//             Alert.alert(
//                 'Đã gửi thanh toán',
//                 'Provider sẽ kiểm tra và xác nhận khoản thanh toán của bạn.'
//             );
//             loadDetail();
//         } else {
//             Alert.alert(
//                 'Không thể gửi thanh toán',
//                 result.payload || 'Vui lòng thử lại.'
//             );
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
//     const hasSubmittedPaymentInfo =
//         ['payment_submitted', 'completed', 'payment_disputed'].includes(booking.status) &&
//         (booking.actual_amount || booking.bill_image || booking.payment_method);

//     return (
//         <SafeAreaContainer style={Styles.screenContainer}>
//             <ScrollView
//                 contentContainerStyle={Styles.scrollContent}
//                 refreshControl={
//                     <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
//                 }
//             >
//                 <Text style={Styles.headerTitle}>Chi tiết đơn #{booking.id}</Text>

//                 {/* Thông tin dịch vụ */}
//                 <View style={Styles.card}>
//                     <Text style={Styles.serviceTitle}>
//                         {booking.service_title || 'Dịch vụ'}
//                     </Text>
//                     <Text style={Styles.priceText}>
//                         Giá đã chốt: {money(booking.total_price)}
//                     </Text>
//                     <Text style={[Styles.detailStatusText, getStatusStyle(booking.status)]}>
//                         Trạng thái: {STATUS_LABELS[booking.status] || booking.status}
//                     </Text>
//                     {!!booking.created_at && (
//                         <Text style={Styles.metaInfoText}>
//                             Thời gian tạo: {booking.created_at}
//                         </Text>
//                     )}
//                     {!!booking.note && (
//                         <Text style={Styles.noteText}>
//                             Ghi chú của bạn: {booking.note}
//                         </Text>
//                     )}
//                 </View>

//                 {/* Thông tin Provider */}
//                 <View style={Styles.customerCard}>
//                     <Text style={Styles.sectionTitle}>Thông tin Provider</Text>
//                     <Text style={Styles.customerNameText}>
//                         {booking.provider_name || 'Provider'}
//                     </Text>
//                     <Text style={Styles.customerPhoneText}>
//                         {booking.provider_phone || 'Chưa cung cấp số điện thoại'}
//                     </Text>

//                     {['accepted', 'in_progress'].includes(booking.status) && (
//                         <TouchableOpacity
//                             style={Styles.callButton}
//                             onPress={() => handleCallProvider(booking.provider_phone)}
//                         >
//                             <Text style={Styles.primaryButtonText}>Gọi Provider</Text>
//                         </TouchableOpacity>
//                     )}
//                 </View>

//                 {/* Thông báo theo trạng thái */}
//                 {booking.status === 'pending' && (
//                     <View style={Styles.infoStatusBox}>
//                         <Text style={Styles.infoStatusText}>
//                             Yêu cầu đã được gửi. Đang chờ Provider xác nhận nhận việc.
//                         </Text>
//                     </View>
//                 )}

//                 {booking.status === 'in_progress' && (
//                     <View style={Styles.infoStatusBox}>
//                         <Text style={Styles.infoStatusText}>
//                             Provider đang thực hiện dịch vụ cho bạn.
//                         </Text>
//                     </View>
//                 )}

//                 {booking.status === 'awaiting_payment' && (
//                     <View style={Styles.card}>
//                         <Text style={Styles.sectionTitle}>Thanh toán dịch vụ</Text>
//                         <Text style={Styles.noteText}>
//                             Công việc đã hoàn thành. Vui lòng thanh toán và gửi thông tin xác nhận cho Provider.
//                         </Text>
//                         <TouchableOpacity
//                             style={Styles.confirmPaymentButton}
//                             onPress={handleOpenPaymentModal}
//                             disabled={actionLoading}
//                         >
//                             <Text style={Styles.primaryButtonText}>Thanh toán ngay</Text>
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 {booking.status === 'payment_submitted' && (
//                     <View style={Styles.awaitingPaymentBox}>
//                         <Text style={Styles.awaitingPaymentText}>
//                             Bạn đã gửi thông tin thanh toán. Đang chờ Provider xác nhận đã nhận tiền.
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
//                             Giao dịch đã hoàn tất. Cảm ơn bạn đã sử dụng dịch vụ!
//                         </Text>
//                     </View>
//                 )}

//                 {['rejected', 'cancelled'].includes(booking.status) && (
//                     <View style={Styles.mutedBannerBox}>
//                         <Text style={Styles.mutedBannerText}>
//                             {booking.status === 'rejected'
//                                 ? 'Provider đã từ chối yêu cầu dịch vụ này.'
//                                 : 'Đơn dịch vụ này đã bị hủy.'}
//                         </Text>
//                         {!!booking.cancel_reason && (
//                             <Text style={Styles.noteText}>Lý do: {booking.cancel_reason}</Text>
//                         )}
//                     </View>
//                 )}

//                 {/* Thông tin biên lai & thanh toán đã gửi */}
//                 {hasSubmittedPaymentInfo && (
//                     <View style={Styles.paymentReceiptCard}>
//                         <Text style={Styles.sectionTitle}>Thông tin thanh toán đã gửi</Text>
//                         <Text style={Styles.receiptDetailText}>
//                             Phương thức:{' '}
//                             {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}
//                         </Text>
//                         {booking.actual_amount != null && (
//                             <Text style={Styles.receiptDetailText}>
//                                 Số tiền đã trả: {money(booking.actual_amount)}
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
//                     </View>
//                 )}

//                 {/* Nút hủy đơn khi còn ở trạng thái cho phép */}
//                 {['pending', 'accepted'].includes(booking.status) && (
//                     <TouchableOpacity
//                         style={Styles.cancelButton}
//                         onPress={handleCancel}
//                         disabled={actionLoading}
//                     >
//                         {actionLoading ? (
//                             <ActivityIndicator color={COLORS.danger} />
//                         ) : (
//                             <Text style={Styles.cancelButtonText}>Yêu cầu hủy đơn</Text>
//                         )}
//                     </TouchableOpacity>
//                 )}
//             </ScrollView>

//             {/* Modal thanh toán */}
//             <Modal
//                 visible={showPaymentModal}
//                 transparent
//                 animationType="slide"
//                 onRequestClose={() => setShowPaymentModal(false)}
//             >
//                 <View style={Styles.modalOverlay}>
//                     <View style={Styles.modalSheet}>
//                         <ScrollView keyboardShouldPersistTaps="handled">
//                             <Text style={Styles.modalTitle}>
//                                 Thanh toán đơn #{booking.id}
//                             </Text>

//                             {paymentMethod === 'bank_transfer' && (
//                                 <View style={Styles.bankInfoBox}>
//                                     <Text style={Styles.bankInfoTitle}>Thông tin nhận chuyển khoản</Text>
//                                     <Text>Ngân hàng: {booking.bank_name || 'Chưa cập nhật'}</Text>
//                                     <Text>Số tài khoản: {booking.bank_account_number || 'Chưa cập nhật'}</Text>
//                                     <Text>Chủ tài khoản: {booking.bank_account_holder || 'Chưa cập nhật'}</Text>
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
//                                             {billImage ? 'Chọn ảnh khác' : '＋ Chọn ảnh biên lai'}
//                                         </Text>
//                                     )}
//                                 </TouchableOpacity>

//                                 {billImage ? (
//                                     <View style={Styles.billPreviewContainer}>
//                                         <AppImage
//                                             imagePath={billImage}
//                                             type="booking_payment"
//                                             style={Styles.billImage}
//                                             contentFit="contain"
//                                         />

//                                         <TouchableOpacity
//                                             onPress={() => setBillImage(null)}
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
//                                 onPress={() => setShowPaymentModal(false)}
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


import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Linking,
    ScrollView,
    Modal,
    TextInput,
    RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Phone } from 'lucide-react-native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import AppImage from '../../components/common/AppImage';
import ServiceInfoCard from '../../components/zones/service/ServiceInfoCard';
import UserAccountZone from '../../components/zones/user/UserAccountZone';
import useAppImagePicker from '../../hooks/useAppImagePicker';
import {
    fetchBookingDetail,
    cancelCustomerBooking,
    submitCustomerPayment,
} from '../../store/slices/bookingSlice';
import { styles as Styles, COLORS } from './Style';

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

export default function CustomerBookingDetailScreen({ route, navigation }) {
    const { bookingId } = route.params || {};
    const dispatch = useDispatch();
    const { currentBooking, isLoading, actionLoading } = useSelector(
        (state) => state.booking
    );

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
    const [actualAmount, setActualAmount] = useState('');
    const [paymentNote, setPaymentNote] = useState('');

    const {
        imageUri: billImage,
        setImageUri: setBillImage,
        pickImage,
        isPicking,
    } = useAppImagePicker({
        allowsEditing: false,
        quality: 0.9,
        selectionLimit: 1,
    });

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

    const handleCallProvider = (phone) => {
        if (!phone) {
            Alert.alert('Thông báo', 'Provider chưa cung cấp số điện thoại.');
            return;
        }
        Linking.openURL(`tel:${phone}`).catch(() => {
            Alert.alert('Lỗi', 'Không thể gọi điện trên thiết bị này.');
        });
    };

    const handleCancel = () => {
        Alert.alert(
            'Xác nhận hủy đơn',
            'Bạn có chắc chắn muốn hủy yêu cầu dịch vụ này không?',
            [
                { text: 'Không', style: 'cancel' },
                {
                    text: 'Đồng ý hủy',
                    style: 'destructive',
                    onPress: async () => {
                        const result = await dispatch(
                            cancelCustomerBooking({
                                booking_id: bookingId,
                                reason_code: 'customer_request',
                            })
                        );
                        if (cancelCustomerBooking.fulfilled.match(result)) {
                            Alert.alert('Thành công', 'Đã hủy đơn.');
                            loadDetail();
                        } else {
                            Alert.alert(
                                'Không thể hủy',
                                result.payload || 'Đơn không thể hủy ở trạng thái hiện tại.'
                            );
                        }
                    },
                },
            ]
        );
    };

    const handleOpenPaymentModal = () => {
        setPaymentMethod('bank_transfer');
        setActualAmount(String(booking?.total_price || ''));
        setPaymentNote('');
        setBillImage(null);
        setShowPaymentModal(true);
    };

    const handleSubmitPayment = async () => {
        const amount = Number(actualAmount);
        if (!Number.isFinite(amount) || amount <= 0) {
            Alert.alert('Số tiền không hợp lệ', 'Vui lòng nhập số tiền đã thanh toán.');
            return;
        }

        const result = await dispatch(
            submitCustomerPayment({
                booking_id: booking.id,
                payment_method: paymentMethod,
                actual_amount: amount,
                note: paymentNote.trim(),
                bill_image: billImage,
            })
        );

        if (submitCustomerPayment.fulfilled.match(result)) {
            setShowPaymentModal(false);
            setBillImage(null);
            Alert.alert(
                'Đã gửi thanh toán',
                'Provider sẽ kiểm tra và xác nhận khoản thanh toán của bạn.'
            );
            loadDetail();
        } else {
            Alert.alert(
                'Không thể gửi thanh toán',
                result.payload || 'Vui lòng thử lại.'
            );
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
    const hasSubmittedPaymentInfo =
        ['payment_submitted', 'completed', 'payment_disputed'].includes(booking.status) &&
        (booking.actual_amount || booking.bill_image || booking.payment_method);

    return (
        <SafeAreaContainer style={Styles.screenContainer}>
            <ScrollView
                contentContainerStyle={Styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                }
            >
                <Text style={Styles.headerTitle}>Chi tiết đơn #{booking.id}</Text>

                {/* Thông tin dịch vụ */}
                <ServiceInfoCard
                    service_information={{
                        title: booking.service_title,
                        price: booking.total_price,
                        description: booking.service_description,
                        image: booking.service_image,
                    }}
                    priceLabel="Giá đã chốt"
                    showCreatedAt={false}
                />

                {/* Trạng thái & thông tin đơn */}
                <View style={Styles.card}>
                    <Text style={[Styles.detailStatusText, getStatusStyle(booking.status)]}>
                        Trạng thái: {STATUS_LABELS[booking.status] || booking.status}
                    </Text>
                    {!!booking.created_at && (
                        <Text style={Styles.metaInfoText}>
                            Thời gian tạo: {booking.created_at}
                        </Text>
                    )}
                    {!!booking.note && (
                        <Text style={Styles.noteText}>
                            Ghi chú của bạn: {booking.note}
                        </Text>
                    )}
                </View>

                {/* Thông tin Provider dùng UserAccountZone */}
                <Text style={Styles.outsideSectionTitle}>Thông tin Provider</Text>
                <View style={Styles.userActionRow}>
                    <View style={Styles.userCardFlex}>
                        <UserAccountZone
                            user_information={{
                                id: booking.provider_id,
                                full_name: booking.provider_name,
                                avatar: booking.provider_avatar,
                                rating: booking.provider_rating,
                            }}
                            showChevron
                        />
                    </View>

                    {['accepted', 'in_progress'].includes(booking.status) && !!booking.provider_phone && (
                        <TouchableOpacity
                            style={Styles.callSquareButton}
                            onPress={() => handleCallProvider(booking.provider_phone)}
                            activeOpacity={0.8}
                            accessibilityLabel="Gọi Provider"
                        >
                            <Phone size={20} color={COLORS.white} />
                        </TouchableOpacity>
                    )}
                </View>

                {!!booking.provider_phone && (
                    <Text style={Styles.customerPhoneText}>
                        SĐT: {booking.provider_phone}
                    </Text>
                )}

                {/* Thông báo theo trạng thái */}
                {booking.status === 'pending' && (
                    <View style={Styles.infoStatusBox}>
                        <Text style={Styles.infoStatusText}>
                            Yêu cầu đã được gửi. Đang chờ Provider xác nhận nhận việc.
                        </Text>
                    </View>
                )}

                {booking.status === 'in_progress' && (
                    <View style={Styles.infoStatusBox}>
                        <Text style={Styles.infoStatusText}>
                            Provider đang thực hiện dịch vụ cho bạn.
                        </Text>
                    </View>
                )}

                {booking.status === 'awaiting_payment' && (
                    <View style={Styles.card}>
                        <Text style={Styles.sectionTitle}>Thanh toán dịch vụ</Text>
                        <Text style={Styles.noteText}>
                            Công việc đã hoàn thành. Vui lòng thanh toán và gửi thông tin xác nhận cho Provider.
                        </Text>
                        <TouchableOpacity
                            style={Styles.confirmPaymentButton}
                            onPress={handleOpenPaymentModal}
                            disabled={actionLoading}
                        >
                            <Text style={Styles.primaryButtonText}>Thanh toán ngay</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {booking.status === 'payment_submitted' && (
                    <View style={Styles.awaitingPaymentBox}>
                        <Text style={Styles.awaitingPaymentText}>
                            Bạn đã gửi thông tin thanh toán. Đang chờ Provider xác nhận đã nhận tiền.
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
                            Giao dịch đã hoàn tất. Cảm ơn bạn đã sử dụng dịch vụ!
                        </Text>
                    </View>
                )}

                {['rejected', 'cancelled'].includes(booking.status) && (
                    <View style={Styles.mutedBannerBox}>
                        <Text style={Styles.mutedBannerText}>
                            {booking.status === 'rejected'
                                ? 'Provider đã từ chối yêu cầu dịch vụ này.'
                                : 'Đơn dịch vụ này đã bị hủy.'}
                        </Text>
                        {!!booking.cancel_reason && (
                            <Text style={Styles.noteText}>Lý do: {booking.cancel_reason}</Text>
                        )}
                    </View>
                )}

                {/* Thông tin biên lai & thanh toán đã gửi */}
                {hasSubmittedPaymentInfo && (
                    <View style={Styles.paymentReceiptCard}>
                        <Text style={Styles.sectionTitle}>Thông tin thanh toán đã gửi</Text>
                        <Text style={Styles.receiptDetailText}>
                            Phương thức:{' '}
                            {booking.payment_method === 'bank_transfer' ? 'Chuyển khoản' : 'Tiền mặt'}
                        </Text>
                        {booking.actual_amount != null && (
                            <Text style={Styles.receiptDetailText}>
                                Số tiền đã trả: {money(booking.actual_amount)}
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
                    </View>
                )}

                {/* Nút hủy đơn khi còn ở trạng thái cho phép */}
                {['pending', 'accepted'].includes(booking.status) && (
                    <TouchableOpacity
                        style={Styles.cancelButton}
                        onPress={handleCancel}
                        disabled={actionLoading}
                    >
                        {actionLoading ? (
                            <ActivityIndicator color={COLORS.danger} />
                        ) : (
                            <Text style={Styles.cancelButtonText}>Yêu cầu hủy đơn</Text>
                        )}
                    </TouchableOpacity>
                )}
            </ScrollView>

            {/* Modal thanh toán */}
            <Modal
                visible={showPaymentModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowPaymentModal(false)}
            >
                <View style={Styles.modalOverlay}>
                    <View style={Styles.modalSheet}>
                        <ScrollView keyboardShouldPersistTaps="handled">
                            <Text style={Styles.modalTitle}>
                                Thanh toán đơn #{booking.id}
                            </Text>

                            {paymentMethod === 'bank_transfer' && (
                                <View style={Styles.bankInfoBox}>
                                    <Text style={Styles.bankInfoTitle}>Thông tin nhận chuyển khoản</Text>
                                    <Text>Ngân hàng: {booking.bank_name || 'Chưa cập nhật'}</Text>
                                    <Text>Số tài khoản: {booking.bank_account_number || 'Chưa cập nhật'}</Text>
                                    <Text>Chủ tài khoản: {booking.bank_account_holder || 'Chưa cập nhật'}</Text>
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
                                            {billImage ? 'Chọn ảnh khác' : '＋ Chọn ảnh biên lai'}
                                        </Text>
                                    )}
                                </TouchableOpacity>

                                {billImage ? (
                                    <View style={Styles.billPreviewContainer}>
                                        <AppImage
                                            imagePath={billImage}
                                            type="booking_payment"
                                            style={Styles.billImage}
                                            contentFit="contain"
                                        />

                                        <TouchableOpacity
                                            onPress={() => setBillImage(null)}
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
                                onPress={() => setShowPaymentModal(false)}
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