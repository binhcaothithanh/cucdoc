

// import React, { useState, useCallback, useMemo } from 'react';
// import {
//     View,
//     Text,
//     FlatList,
//     TouchableOpacity,
//     ActivityIndicator,
//     RefreshControl,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { useFocusEffect } from '@react-navigation/native';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import CustomPicker from '../../components/common/CustomPicker';
// import { fetchProviderBookings } from '../../store/slices/bookingSlice';
// import { styles as Styles, COLORS } from './Style';

// const STATUS_OPTIONS = [
//     { value: 'all', label: 'Tất cả trạng thái' },
//     { value: 'pending', label: 'Chờ duyệt' },
//     { value: 'accepted', label: 'Đã nhận' },
//     { value: 'in_progress', label: 'Đang làm' },
//     { value: 'awaiting_payment', label: 'Chờ khách trả' },
//     { value: 'payment_submitted', label: 'Chờ xác nhận tiền' },
//     { value: 'payment_disputed', label: 'Tranh chấp' },
//     { value: 'completed', label: 'Hoàn tất' },
//     { value: 'rejected', label: 'Đã từ chối' },
//     { value: 'cancelled', label: 'Đã hủy' },
// ];

// const STATUS_LABELS = {
//     pending: 'Chờ duyệt',
//     accepted: 'Đã nhận',
//     in_progress: 'Đang làm',
//     awaiting_payment: 'Chờ khách trả',
//     payment_submitted: 'Chờ xác nhận tiền',
//     payment_disputed: 'Tranh chấp',
//     completed: 'Hoàn tất',
//     rejected: 'Đã từ chối',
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

// export default function ProviderBookingsScreen({ navigation }) {
//     const dispatch = useDispatch();
//     const [filterStatus, setFilterStatus] = useState('all');
//     const [isRefreshing, setIsRefreshing] = useState(false);

//     const { providerBookings = [], isLoading } = useSelector((state) => state.booking);

//     const loadHistory = useCallback(() => {
//         dispatch(fetchProviderBookings(filterStatus));
//     }, [dispatch, filterStatus]);

//     useFocusEffect(
//         useCallback(() => {
//             loadHistory();
//         }, [loadHistory])
//     );

//     const handleRefresh = async () => {
//         setIsRefreshing(true);
//         await dispatch(fetchProviderBookings(filterStatus));
//         setIsRefreshing(false);
//     };

//     const handleStatusChange = (nextStatus) => {
//         setFilterStatus(nextStatus);
//     };

//     const filteredBookings = useMemo(() => {
//         if (filterStatus === 'all') return providerBookings;
//         return providerBookings.filter((item) => item.status === filterStatus);
//     }, [providerBookings, filterStatus]);

//     const renderItem = ({ item }) => (
//         <TouchableOpacity
//             style={Styles.historyCard}
//             onPress={() => navigation.navigate('ProviderBookingDetail', { bookingId: item.id })}
//         >
//             <View style={Styles.historyCardHeader}>
//                 <Text style={Styles.historyServiceTitle} numberOfLines={1}>
//                     {item.service_title}
//                 </Text>
//                 <Text style={[Styles.historyStatusBadge, getStatusStyle(item.status)]}>
//                     {STATUS_LABELS[item.status] || item.status}
//                 </Text>
//             </View>

//             <Text style={Styles.historyCustomerText}>
//                 Khách hàng:{' '}
//                 <Text style={Styles.historyCustomerBold}>
//                     {item.customer_name || 'Khách lẻ'}
//                 </Text>
//             </Text>
//             <Text style={Styles.historyPriceText}>
//                 Giá: {Number(item.total_price || 0).toLocaleString('vi-VN')} VNĐ
//             </Text>
//             {/* <Text style={Styles.historyHintText}>
//                 Chạm để xem chi tiết phiên làm việc →
//             </Text> */}
//         </TouchableOpacity>
//     );

//     return (
//         <SafeAreaContainer style={Styles.screenContainer}>
//             <View style={Styles.historyContainer}>
//                 <Text style={Styles.historyScreenTitle}>Lịch sử giao dịch</Text>

//                 <View style={Styles.filterHeader}>
//                     <CustomPicker

//                         value={filterStatus}
//                         options={STATUS_OPTIONS}
//                         onSelect={handleStatusChange}
//                         placeholder="Tất cả trạng thái"
//                     />
//                 </View>

//                 {isLoading && !isRefreshing ? (
//                     <View style={Styles.centeredContainer}>
//                         <ActivityIndicator size="large" color={COLORS.blue} />
//                     </View>
//                 ) : (
//                     <FlatList
//                         data={filteredBookings}
//                         keyExtractor={(item) => String(item.id)}
//                         renderItem={renderItem}
//                         contentContainerStyle={Styles.historyListContent}
//                         refreshControl={
//                             <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
//                         }
//                         ListEmptyComponent={
//                             <Text style={Styles.emptyListText}>
//                                 Không có giao dịch nào.
//                             </Text>
//                         }
//                     />
//                 )}
//             </View>
//         </SafeAreaContainer>
//     );
// }




import React, { useState, useCallback, useMemo } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import CustomPicker from '../../components/common/CustomPicker';
import { ScreenTopBar } from '../../components/zones/ScreenChrome';
import { fetchProviderBookings } from '../../store/slices/bookingSlice';
// import ServiceInfoCard from '../../components/zones/service/ServiceInfoCard';
import { styles as Styles, COLORS } from './Style';

const STATUS_OPTIONS = [
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'pending', label: 'Chờ duyệt' },
    { value: 'accepted', label: 'Đã nhận' },
    { value: 'in_progress', label: 'Đang làm' },
    { value: 'awaiting_payment', label: 'Chờ khách trả' },
    { value: 'payment_submitted', label: 'Chờ xác nhận tiền' },
    { value: 'payment_disputed', label: 'Tranh chấp' },
    { value: 'completed', label: 'Hoàn tất' },
    { value: 'rejected', label: 'Đã từ chối' },
    { value: 'cancelled', label: 'Đã hủy' },
];

const STATUS_LABELS = STATUS_OPTIONS.reduce((acc, item) => {
    if (item.value !== 'all') {
        acc[item.value] = item.label;
    }
    return acc;
}, {});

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

export default function ProviderBookingsScreen({ navigation }) {
    const dispatch = useDispatch();
    const [filterStatus, setFilterStatus] = useState('all');
    const [isRefreshing, setIsRefreshing] = useState(false);

    const { providerBookings = [], isLoading } = useSelector((state) => state.booking);

    const loadHistory = useCallback(() => {
        dispatch(fetchProviderBookings(filterStatus));
    }, [dispatch, filterStatus]);

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [loadHistory])
    );

    const handleBack = useCallback(() => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('ProfileTab');
        }
    }, [navigation]);

    const handleRefresh = useCallback(async () => {
        setIsRefreshing(true);
        await dispatch(fetchProviderBookings(filterStatus));
        setIsRefreshing(false);
    }, [dispatch, filterStatus]);

    const handleStatusChange = useCallback((nextStatus) => {
        setFilterStatus(nextStatus);
    }, []);

    const filteredBookings = useMemo(() => {
        if (filterStatus === 'all') return providerBookings;
        return providerBookings.filter((item) => item.status === filterStatus);
    }, [providerBookings, filterStatus]);

    const renderItem = useCallback(
        ({ item }) => (

            <TouchableOpacity
                style={Styles.historyCard}
                activeOpacity={0.8}
                onPress={() =>
                    navigation.navigate('ProviderBookingDetail', { bookingId: item.id })
                }
            >
                <View style={Styles.historyCardHeader}>
                    <Text style={Styles.historyServiceTitle} numberOfLines={1}>
                        {item.service_title}
                    </Text>
                    <Text style={[Styles.historyStatusBadge, getStatusStyle(item.status)]}>
                        {STATUS_LABELS[item.status] || item.status}
                    </Text>
                </View>

                <Text style={Styles.historyCustomerText}>
                    Khách hàng:{' '}
                    <Text style={Styles.historyCustomerBold}>
                        {item.customer_name || 'Khách lẻ'}
                    </Text>
                </Text>
                <Text style={Styles.historyPriceText}>
                    Giá: {Number(item.total_price || 0).toLocaleString('vi-VN')} VNĐ
                </Text>
            </TouchableOpacity>
        ),
[navigation]
    );

return (
    <SafeAreaContainer style={Styles.screenContainer}>
        {/* <ScreenTopBar mode="close"  title="Lịch sử giao dịch" onBack={handleBack} /> */}
        <View style={Styles.historyContainer}>

            <Text style={Styles.historyScreenTitle}>
                Đơn dịch vụ của tôi
            </Text>
            <View style={Styles.filterHeader}>
                <CustomPicker
                    value={filterStatus}
                    options={STATUS_OPTIONS}
                    onSelect={handleStatusChange}
                    placeholder="Tất cả trạng thái"
                />
            </View>

            {isLoading && !isRefreshing ? (
                <View style={Styles.centeredContainer}>
                    <ActivityIndicator size="large" color={COLORS.blue || COLORS.primary} />
                </View>
            ) : (
                <FlatList
                    data={filteredBookings}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={renderItem}
                    contentContainerStyle={Styles.historyListContent}
                    refreshControl={
                        <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                    }
                    ListEmptyComponent={
                        <Text style={Styles.emptyListText}>
                            Không có giao dịch nào.
                        </Text>
                    }
                />
            )}
        </View>
    </SafeAreaContainer>
);
}