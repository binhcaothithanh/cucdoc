// import React, { useEffect } from 'react';
// import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import { fetchPublicProfile } from '../../store/slices/wallSlice';

// export default function PublicProfileScreen({ route, navigation }) {
//     // console.log('UserProfileScreen route.params:', route);
//     const { userId } = route.params;
//     const dispatch = useDispatch();
    
//     // Lấy dữ liệu từ wallSlice
//     const { selectedProfile, selectedServices, profileLoading } = useSelector((state) => state.wall);

//     useEffect(() => {
//         if (userId) {
//             dispatch(fetchPublicProfile(userId));
//         }
//     }, [userId]);

//     if (profileLoading) {
//         return (
//             <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                 <ActivityIndicator size="large" color="#007AFF" />
//             </SafeAreaContainer>
//         );
//     }

//     // console.log('UserProfileScreen selectedProfile:', selectedProfile);

//     return (
//         <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
//             <ScrollView style={{ padding: 16 }}>
//                 <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 15 }}>
//                     <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{selectedProfile?.full_name}</Text>
//                     <Text style={{ color: '#666', marginTop: 4 }}>{selectedProfile?.bio}</Text>
//                     <Text style={{ color: '#666', marginTop: 4 }}>Trạng thái: {selectedProfile?.status}</Text>
//                 </View>

//                 <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
//                     <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>Dịch vụ đang cung cấp</Text>
//                     {selectedServices && selectedServices.length > 0 ? (
//                         selectedServices.map((item) => (
//                             <TouchableOpacity
//                                 key={item.id}
//                                 style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
//                                 onPress={() => navigation.navigate('BookingScreen', { service: item })}
//                             >
//                                 <View style={{ flex: 1, marginRight: 10 }}>
//                                     <Text style={{ fontWeight: 'bold', fontSize: 15 }}>{item.title}</Text>
//                                     <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 2 }}>
//                                         {Number(item.price).toLocaleString()} VNĐ
//                                     </Text>
//                                 </View>
//                                 <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Đặt lịch &gt;</Text>
//                             </TouchableOpacity>
//                         ))
//                     ) : (
//                         <Text style={{ color: '#888', fontStyle: 'italic', textAlign: 'center', marginVertical: 10 }}>
//                             Chưa có dịch vụ nào đang hoạt động.
//                         </Text>
//                     )}
//                 </View>
//             </ScrollView>
//         </SafeAreaContainer>
//     );
// }



import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
    ChevronLeft,
    Heart,
    MapPin,
    Star,
    User,
} from 'lucide-react-native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import AppImage from '../../components/common/AppImage';
import ServiceInfoCard from '../../components/zones/service/ServiceInfoCard';
import { fetchPublicProfile } from '../../store/slices/wallSlice';
import { styles, COLORS } from './Style';

// Dữ liệu hardcode tạm cho tab Rating (chưa móc nối API/DB)
const MOCK_REVIEWS = [
    {
        id: 'rev-1',
        reviewerName: 'Anonymous 1',
        rating: 4,
        comment: 'She so polite and beautiful',
        date: '05-04-2024',
        imageUri:
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: 'rev-2',
        reviewerName: 'Anonymous 2',
        rating: 5,
        comment: 'She so polite and beautiful',
        date: '02-04-2024',
        imageUri:
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
    },
];

function StarRow({ count = 5, size = 15, color = COLORS.starYellow }) {
    return (
        <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map((index) => (
                <Star
                    key={index}
                    size={size}
                    color={color}
                    fill={index <= count ? color : 'transparent'}
                />
            ))}
        </View>
    );
}

export default function PublicProfileScreen({ route, navigation }) {
    const { userId, userInfo } = route?.params || {};
    const dispatch = useDispatch();

    const { selectedProfile, selectedServices, profileLoading } = useSelector(
        (state) => state.wall
    );

    const [activeTab, setActiveTab] = useState('rating'); // 'rating' | 'services'
    const [isFollowed, setIsFollowed] = useState(false);

    useEffect(() => {
        if (userId) {
            dispatch(fetchPublicProfile(userId));
        }
    }, [dispatch, userId]);

    const displayName =
        selectedProfile?.full_name || userInfo?.full_name || 'Jenny (18)';
    const avatarPath =
        selectedProfile?.avatar_url || userInfo?.avatar || '';
    const followersCount =
        selectedProfile?.followers_count ?? 2000;
    const bookedCount =
        selectedProfile?.booked_count ?? 2000;
    const locationText =
        selectedProfile?.city || selectedProfile?.location || 'Ho Chi Minh city';

    return (
        <SafeAreaContainer style={styles.container}>
            {/* 1. PHẦN CỐ ĐỊNH TRÊN CÙNG: Top Bar + User Infor + Tab Bar */}
            <View style={styles.stickyTopSection}>
                {/* Top Bar với nút Back */}
                <View style={styles.topBar}>
                    <TouchableOpacity
                        style={styles.backBtn}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.75}
                        accessibilityLabel="Quay lại"
                    >
                        <ChevronLeft size={26} color={COLORS.primary} strokeWidth={2.5} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.followBtn,
                            isFollowed && styles.followBtnActive,
                        ]}
                        onPress={() => setIsFollowed((prev) => !prev)}
                        activeOpacity={0.8}
                    >
                        <Heart
                            size={14}
                            color={isFollowed ? COLORS.primary : COLORS.surface}
                            fill={isFollowed ? COLORS.primary : COLORS.surface}
                        />
                        <Text
                            style={[
                                styles.followBtnText,
                                isFollowed && styles.followBtnTextActive,
                            ]}
                        >
                            {isFollowed ? 'Following' : 'Follow'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Khối thông tin User */}
                <View style={styles.profileBlock}>
                    <View style={styles.avatarWrapper}>
                        {avatarPath ? (
                            <AppImage
                                imagePath={avatarPath}
                                type="avatar"
                                style={styles.avatarImage}
                                contentFit="cover"
                            />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <User size={40} color={COLORS.textMuted} />
                            </View>
                        )}
                        <View style={styles.onlineDot} />
                    </View>

                    <View style={styles.topRatingSpacer}>
                        <StarRow count={5} size={16} />
                    </View>

                    <Text style={styles.userName} numberOfLines={1}>
                        {displayName}
                    </Text>

                    <Text style={styles.statText}>Follower {followersCount}</Text>
                    <Text style={styles.statText}>Booked {bookedCount} times</Text>

                    <View style={styles.locationRow}>
                        <MapPin size={14} color={COLORS.primary} />
                        <Text style={styles.locationText} numberOfLines={1}>
                            {locationText}
                        </Text>
                    </View>
                </View>

                {/* Thanh chuyển Tab (Rating / Services) */}
                <View style={styles.tabBar}>
                    <TouchableOpacity
                        style={styles.tabItem}
                        onPress={() => setActiveTab('rating')}
                        activeOpacity={0.75}
                    >
                        <Text
                            style={[
                                styles.tabLabel,
                                activeTab === 'rating' && styles.tabLabelActive,
                            ]}
                        >
                            Rating
                        </Text>
                        {activeTab === 'rating' && <View style={styles.tabIndicator} />}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.tabItem}
                        onPress={() => setActiveTab('services')}
                        activeOpacity={0.75}
                    >
                        <Text
                            style={[
                                styles.tabLabel,
                                activeTab === 'services' && styles.tabLabelActive,
                            ]}
                        >
                            Services
                        </Text>
                        {activeTab === 'services' && <View style={styles.tabIndicator} />}
                    </TouchableOpacity>
                </View>
            </View>

            {/* 2. PHẦN CUỘN ĐỘC LẬP BÊN DƯỚI (User info ở trên vẫn giữ nguyên) */}
            <ScrollView
                style={styles.scrollArea}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {activeTab === 'rating' ? (
                    <View>
                        <View style={styles.reviewSummaryRow}>
                            <Text style={styles.reviewSummaryLabel}>People reviews: </Text>
                            <StarRow count={4} size={15} />
                            <Text style={styles.reviewSummaryScore}>
                                {' '}4/5 (600 Booking)
                            </Text>
                        </View>

                        {MOCK_REVIEWS.map((review) => (
                            <View key={review.id} style={styles.reviewCard}>
                                <View style={styles.reviewHeaderRow}>
                                    <View style={styles.reviewerAvatar}>
                                        <User size={16} color={COLORS.surface} />
                                    </View>
                                    <Text style={styles.reviewerName}>
                                        {review.reviewerName}
                                    </Text>
                                    <StarRow count={review.rating} size={14} />
                                </View>

                                <Text style={styles.reviewComment}>
                                    {review.comment}
                                </Text>

                                <AppImage
                                    source={{ uri: review.imageUri }}
                                    style={styles.reviewImage}
                                    contentFit="cover"
                                />

                                <Text style={styles.reviewDate}>{review.date}</Text>
                                <View style={styles.reviewDivider} />
                            </View>
                        ))}
                    </View>
                ) : (
                    <View>
                        {profileLoading ? (
                            <View style={styles.loadingBox}>
                                <ActivityIndicator size="large" color={COLORS.accentBlue} />
                            </View>
                        ) : selectedServices && selectedServices.length > 0 ? (
                            selectedServices.map((item) => (
                                <ServiceInfoCard
                                    key={item.id}
                                    service_information={item}
                                    showCreatedAt={false}
                                    onPress={() =>
                                        navigation.navigate('BookingScreen', { service: item })
                                    }
                                />
                            ))
                        ) : (
                            <View style={styles.emptyBox}>
                                <Text style={styles.emptyText}>
                                    Chưa có dịch vụ nào đang hoạt động.
                                </Text>
                            </View>
                        )}
                    </View>
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}