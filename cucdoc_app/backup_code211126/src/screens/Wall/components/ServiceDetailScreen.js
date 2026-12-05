// import React, { useEffect } from 'react';
// import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
// import { Image } from 'expo-image';
// import { useDispatch, useSelector } from 'react-redux';
// import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
// import { getServiceImageUrl } from '../../../utils/imageHelper';
// import { fetchServiceDetail, clearServiceDetail } from '../../../store/slices/serviceSlice';

// export default function ServiceDetailScreen({ route, navigation }) {
//     const dispatch = useDispatch();

//     // Nhận params từ màn hình trước truyền sang (có thể là service object từ tab service, hoặc chỉ có service_id từ post)
//     const { service, serviceId } = route.params || {};

//     // Lấy dữ liệu chi tiết service từ Redux Store của serviceSlice
//     // const { currentService, isLoading, error } = useSelector((state) => state.service);

//     // Xác định ID cần gọi API (ưu tiên serviceId truyền vào, nếu không có thì lấy id từ object service)
//     // const targetId = serviceId || service?.id || service?.service_id;

//     useEffect(() => {
//         if (targetId) {
//             // dispatch(clearServiceDetail());
//             dispatch(fetchServiceDetail(targetId));
//         }

//         // Cleanup: Xóa state khi unmount màn hình để lần sau vào không bị chớp dữ liệu cũ
//         return () => {
//             dispatch(clearServiceDetail());
//         };
//     }, [dispatch, targetId]);

//     // Ưu tiên hiển thị dữ liệu mới fetch từ API qua Redux, nếu chưa có thì tạm dùng dữ liệu cũ truyền qua (nếu có)
//     // const displayService = currentService || service;

//     // const currentServiceId =
//     // currentService?.id ?? currentService?.service_id;

//     // const displayService =
//     //     currentService &&
//     //         String(currentServiceId) === String(targetId)
//     //         ? currentService
//     //         : service &&
//     //             String(service.id ?? service.service_id) === String(targetId)
//     //             ? service
//     //             : null;

//     const {
//         currentService,
//         currentServiceId,
//         isLoading,
//         error,
//     } = useSelector((state) => state.service);

//     const targetId = serviceId || service?.id || service?.service_id;

//     const displayService =
//         currentService &&
//             String(currentServiceId) === String(targetId)
//             ? currentService
//             : (
//                 service &&
//                     String(service.id ?? service.service_id) === String(targetId)
//                     ? service
//                     : null
//             );

//     // const rawImage = displayService?.images || displayService?.image;
//     const imageUri = getServiceImageUrl(displayService?.images);

//     const formatPrice = (price) => {
//         const num = Number(price);
//         if (isNaN(num) || num <= 0) return 'Liên hệ';
//         return `${num.toLocaleString('vi-VN')} VNĐ`;
//     };
//     console.log('ServiceDetailScreen displayService:', displayService);
//     if (isLoading && !currentService) {
//         return (
//             <SafeAreaContainer style={styles.safeArea}>
//                 <View style={styles.centerContainer}>
//                     <ActivityIndicator size="large" color="#007AFF" />
//                     <Text style={{ marginTop: 10, color: '#666' }}>Đang tải thông tin dịch vụ...</Text>
//                 </View>
//             </SafeAreaContainer>
//         );
//     }

//     return (
//         <SafeAreaContainer style={styles.safeArea}>
//             <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
//                 {/* Hình ảnh dịch vụ */}
//                 {imageUri ? (
//                     <Image
//                         source={{ uri: imageUri }}
//                         style={styles.bannerImage}
//                         contentFit="cover"
//                         transition={200}
//                     />
//                 ) : (
//                     <View style={[styles.bannerImage, styles.placeholderImage]}>
//                         <Text style={styles.placeholderText}>Không có hình ảnh</Text>
//                     </View>
//                 )}

//                 {/* Thông tin Provider */}
//                 {(displayService?.full_name || displayService?.author_name) && (
//                     <View style={styles.providerCard}>
//                         {displayService?.avatar_url ? (
//                             <Image source={{ uri: displayService.avatar_url }} style={styles.avatar} />
//                         ) : (
//                             <View style={[styles.avatar, styles.placeholderAvatar]}>
//                                 <Text style={styles.avatarText}>
//                                     {(displayService?.full_name || displayService?.author_name)?.charAt(0)?.toUpperCase()}
//                                 </Text>
//                             </View>
//                         )}
//                         <View style={styles.providerInfo}>
//                             <Text style={styles.providerLabel}>Chuyên viên / Đơn vị cung cấp</Text>
//                             <Text style={styles.providerName}>{displayService?.full_name || displayService?.author_name}</Text>
//                         </View>
//                     </View>
//                 )}

//                 {/* Chi tiết nội dung */}
//                 <View style={styles.contentCard}>
//                     <Text style={styles.title}>{displayService?.title || 'Chi tiết dịch vụ'}</Text>
//                     <Text style={styles.price}>{formatPrice(displayService?.price)}</Text>

//                     <View style={styles.divider} />

//                     <Text style={styles.sectionHeader}>Mô tả dịch vụ</Text>
//                     <Text style={styles.description}>
//                         {displayService?.description || 'Chưa có mô tả chi tiết cho dịch vụ này.'}
//                     </Text>
//                 </View>

//                 {/* Nút Đặt lịch */}
//                 <TouchableOpacity
//                     style={styles.bookingButton}
//                     activeOpacity={0.8}
//                     onPress={() => navigation.navigate('BookingScreen', { service: displayService })}
//                 >
//                     <Text style={styles.bookingButtonText}>📅 Đặt lịch dịch vụ này ngay</Text>
//                 </TouchableOpacity>
//             </ScrollView>
//         </SafeAreaContainer>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: { flex: 1, backgroundColor: '#f4f6f8' },
//     container: { padding: 16, paddingBottom: 30 },
//     centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//     bannerImage: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16, backgroundColor: '#e1e4e8' },
//     placeholderImage: { justifyContent: 'center', alignItems: 'center' },
//     placeholderText: { color: '#8c959f', fontSize: 14 },
//     providerCard: {
//         flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
//         padding: 12, borderRadius: 12, marginBottom: 16,
//         shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2,
//     },
//     avatar: { width: 45, height: 45, borderRadius: 22.5, marginRight: 12 },
//     placeholderAvatar: { backgroundColor: '#007AFF', justifyContent: 'center', alignItems: 'center' },
//     avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
//     providerInfo: { flex: 1 },
//     providerLabel: { fontSize: 12, color: '#57606a' },
//     providerName: { fontSize: 15, fontWeight: '600', color: '#24292f', marginTop: 2 },
//     contentCard: {
//         backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 20,
//         shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2,
//     },
//     title: { fontSize: 20, fontWeight: 'bold', color: '#24292f', marginBottom: 8 },
//     price: { fontSize: 18, color: '#cf222e', fontWeight: '700', marginBottom: 12 },
//     divider: { height: 1, backgroundColor: '#eaeef2', marginVertical: 12 },
//     sectionHeader: { fontSize: 14, fontWeight: '600', color: '#57606a', marginBottom: 6, textTransform: 'uppercase' },
//     description: { fontSize: 15, color: '#57606a', lineHeight: 22 },
//     bookingButton: {
//         backgroundColor: '#007AFF', paddingVertical: 16, borderRadius: 12, alignItems: 'center',
//         shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 4,
//     },
//     bookingButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
// });


import React, { useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
import AppImage from '../../../components/common/AppImage';

import {
    fetchServiceDetail,
    clearServiceDetail,
} from '../../../store/slices/serviceSlice';

export default function ServiceDetailScreen({ route, navigation }) {
    const dispatch = useDispatch();

    const { service, serviceId } = route.params || {};

    const {
        currentService,
        currentServiceId,
        isLoading,
        error,
    } = useSelector((state) => state.service);

    const targetId =
        serviceId || service?.id || service?.service_id;

    useEffect(() => {
        if (targetId) {
            dispatch(fetchServiceDetail(targetId));
        }

        return () => {
            dispatch(clearServiceDetail());
        };
    }, [dispatch, targetId]);

    // Ưu tiên dữ liệu mới từ API.
    const displayService =
        currentService &&
        String(currentServiceId) === String(targetId)
            ? currentService
            : service &&
              String(service.id ?? service.service_id) ===
                  String(targetId)
                ? service
                : null;

    const formatPrice = (price) => {
        const num = Number(price);

        if (isNaN(num) || num <= 0) {
            return 'Liên hệ';
        }

        return `${num.toLocaleString('vi-VN')} VNĐ`;
    };

    if (isLoading && !displayService) {
        return (
            <SafeAreaContainer style={styles.safeArea}>
                <View style={styles.centerContainer}>
                    <ActivityIndicator
                        size="large"
                        color="#007AFF"
                    />
                    <Text style={{ marginTop: 10, color: '#666' }}>
                        Đang tải thông tin dịch vụ...
                    </Text>
                </View>
            </SafeAreaContainer>
        );
    }

    if (!displayService) {
        return (
            <SafeAreaContainer style={styles.safeArea}>
                <View style={styles.centerContainer}>
                    <Text style={{ color: '#666' }}>
                        {error || 'Không tìm thấy thông tin dịch vụ.'}
                    </Text>
                </View>
            </SafeAreaContainer>
        );
    }

    return (
        <SafeAreaContainer style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                {/* Ảnh dịch vụ */}
                <AppImage
                    imagePath={displayService?.images}
                    type="service"
                    style={styles.bannerImage}
                />

                {/* Thông tin Provider */}
                {(displayService?.full_name ||
                    displayService?.author_name) && (
                    <View style={styles.providerCard}>
                        <AppImage
                            imagePath={displayService?.avatar_url}
                            type="service"
                            style={styles.avatar}
                        />

                        <View style={styles.providerInfo}>
                            <Text style={styles.providerLabel}>
                                Chuyên viên / Đơn vị cung cấp
                            </Text>

                            <Text style={styles.providerName}>
                                {displayService?.full_name ||
                                    displayService?.author_name}
                            </Text>
                        </View>
                    </View>
                )}

                {/* Chi tiết nội dung */}
                <View style={styles.contentCard}>
                    <Text style={styles.title}>
                        {displayService?.title || 'Chi tiết dịch vụ'}
                    </Text>

                    <Text style={styles.price}>
                        {formatPrice(displayService?.price)}
                    </Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionHeader}>
                        Mô tả dịch vụ
                    </Text>

                    <Text style={styles.description}>
                        {displayService?.description ||
                            'Chưa có mô tả chi tiết cho dịch vụ này.'}
                    </Text>
                </View>

                {/* Nút đặt lịch */}
                <TouchableOpacity
                    style={styles.bookingButton}
                    activeOpacity={0.8}
                    onPress={() =>
                        navigation.navigate('BookingScreen', {
                            service: displayService,
                        })
                    }
                >
                    <Text style={styles.bookingButtonText}>
                        📅 Đặt lịch dịch vụ này ngay
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaContainer>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f4f6f8',
    },

    container: {
        padding: 16,
        paddingBottom: 30,
    },

    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    bannerImage: {
        width: '100%',
        height: 220,
        borderRadius: 12,
        marginBottom: 16,
        backgroundColor: '#e1e4e8',
    },

    providerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },

    avatar: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        marginRight: 12,
    },

    providerInfo: {
        flex: 1,
    },

    providerLabel: {
        fontSize: 12,
        color: '#57606a',
    },

    providerName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#24292f',
        marginTop: 2,
    },

    contentCard: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#24292f',
        marginBottom: 8,
    },

    price: {
        fontSize: 18,
        color: '#cf222e',
        fontWeight: '700',
        marginBottom: 12,
    },

    divider: {
        height: 1,
        backgroundColor: '#eaeef2',
        marginVertical: 12,
    },

    sectionHeader: {
        fontSize: 14,
        fontWeight: '600',
        color: '#57606a',
        marginBottom: 6,
        textTransform: 'uppercase',
    },

    description: {
        fontSize: 15,
        color: '#57606a',
        lineHeight: 22,
    },

    bookingButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },

    bookingButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
