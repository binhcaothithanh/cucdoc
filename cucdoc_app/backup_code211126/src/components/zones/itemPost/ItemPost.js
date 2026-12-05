// // src/components/zones/itemPost/ItemPost.js
// import React from 'react';
// import { View, Text, TouchableOpacity } from 'react-native';
// import { Image } from 'expo-image';
// import { itemStyle } from './itemStyle';

// export default function ItemPost({ item, navigation }) {
//     console.log('Rendering ItemPost with item:', item);
//     const getSafeImageSource = () => {
//         if (item && item.images) {
//             const imageBaseUrl = process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL || 'https://mc.com';
//             const imgUri = item.images.startsWith('http')
//                 ? item.images
//                 : `${imageBaseUrl}${item.images}`;
//             return { uri: imgUri };
//         }
//         return { uri: 'http://vin.cucdoc.com/assets/images/service/service_noimage.png' };
//     };

//     // Chuyển đến trang Profile của người đăng (Owner)
//     const handlePressProfile = () => {
//         if (item?.owner_id) {
//             navigation.navigate('UserProfile', { userId: item.owner_id });
//         }
//     };

//     return (

//         <View style={{ backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 8 }}>

//             {/* 1. Nút bấm tên Creator -> Sang User Profile */}
//             <TouchableOpacity onPress={() => navigation.navigate('PublicProfile', { userId: item.author_id })}>
//                 <Text style={{ fontWeight: 'bold', fontSize: 15, color: '#007AFF' }}>{item.full_name || 'Provider Name'}</Text>
//             </TouchableOpacity>
//             <Text style={{ fontSize: 11, color: '#888', marginBottom: 10 }}>{item.created_at}</Text>

//             {/* 2. Nút bấm nội dung/ảnh bài viết -> Sang Service Detail (dựa trên service_id của post) */}
//             <TouchableOpacity
//                 onPress={() => {
//                     if (item.item_type === 'post') {
//                         navigation.navigate('PostDetail', { post: item });
//                     } else if (item.item_type === 'service') {
//                         navigation.navigate('ServiceDetail', { serviceId: item.service_id });
//                     }
//                 }}
//             >
//                 <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 6 }}>{item.title}</Text>
//                 <Text style={{ color: '#444', marginBottom: 10 }}>{item.content}</Text>

//                 {item.images ? (
//                     <Image
//                         cachePolicy="memory-disk"
//                         source={getSafeImageSource()} style={{ width: '100%', height: 180, borderRadius: 6 }}
//                     />
//                 ) : null}
//             </TouchableOpacity>

//         </View>
//     );
// }

import React, { useState, useEffect } from 'react';
import {
    KeyboardAvoidingView, Platform,
    View,
    Text,
    TouchableOpacity,
    Modal,
    TextInput,
    ScrollView,
    Alert,
    ActivityIndicator
} from 'react-native';
// import { Image } from 'expo-image';
import AppImage from '../../common/AppImage';
import * as ImagePicker from 'expo-image-picker';
import { useSelector } from 'react-redux';
import { itemStyle } from './itemStyle';

// const DEFAULT_IMAGE =
//     'https://vin.cucdoc.com/assets/images/service/service_noimage.png';

export default function ItemPost({ item, navigation, onDelete, onUpdate }) {
    if (!item) return null;

    const userInfo = useSelector((state) => state.auth.userInfo);
    const myServices = useSelector((state) => state.profile.services || []);

    // Kiểm tra xem user hiện tại có phải là chủ bài post không
    const isOwner = userInfo && String(userInfo.id) === String(item.user_id);

    // State cho Modal Sửa bài post
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [postContent, setPostContent] = useState(item.description || '');
    const [postImage, setPostImage] = useState(item.images || null);
    const [selectedServiceId, setSelectedServiceId] = useState(item.service_id || null);
    const [isActionLoading, setIsActionLoading] = useState(false);

    useEffect(() => {
        (async () => {
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        })();
    }, []);

    // const imageBaseUrl =
    //     process.env.EXPO_PUBLIC_IMAGE_POST_URL || 'https://mc.com';

    // const getSafeImageSource = () => {
    //     if (typeof postImage === 'string' && postImage.startsWith('file://')) {
    //         return { uri: postImage };
    //     }

    //     if (
    //         typeof item.images !== 'string' ||
    //         !item.images.trim()
    //     ) {
    //         return { uri: DEFAULT_IMAGE };
    //     }

    //     const imagePath = item.images.trim();

    //     if (/^https?:\/\//i.test(imagePath)) {
    //         return { uri: imagePath };
    //     }

    //     return {
    //         uri: `${imageBaseUrl.replace(/\/$/, '')}/${imagePath.replace(/^\//, '')}`,
    //     };
    // };

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: false,
            quality: 0.9,
            selectionLimit: 1,
            preferredAssetRepresentationMode: ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            setPostImage(result.assets[0].uri);
        }
    };

    const handlePressProfile = () => {
        if (!item.user_id) return;

        navigation.navigate('PublicProfile', {
            userId: item.user_id,
        });
    };

    // Xử lý khi click vào item
    const handlePressItem = () => {
        // NẾU LÀ CHỦ NHÂN: Click vào bài post là mở thẳng bảng Sửa luôn, cấm tuyệt đối việc tự mua dịch vụ của mình
        if (isOwner) {
            setIsEditModalVisible(true);
            return;
        }

        // NẾU LÀ KHÁCH HÀNG: Cho phép xem chi tiết hoặc qua trang mua dịch vụ như bình thường
        let currentType = item.item_type;
        if (!currentType) {
            if (item.service_id && !item.post_id) {
                currentType = 'service';
            } else {
                currentType = 'post';
            }
        }

        if (currentType === 'post') {
            navigation.navigate('PostDetail', {
                post: item,
            });
            return;
        }

        if (currentType === 'service') {
            const targetServiceId = item.service_id || item.id;
            if (!targetServiceId) {
                console.warn(
                    '[ItemPost] Missing service_id/id:',
                    item
                );
                return;
            }

            navigation.navigate('ServiceDetail', {
                serviceId: targetServiceId,
            });
            return;
        }

        console.warn(
            '[ItemPost] Unknown item_type:',
            item.item_type
        );
    };

    // Xử lý Xóa bài viết
    const handleDeletePost = () => {
        Alert.alert(
            'Xác nhận xóa',
            'Bạn có chắc chắn muốn xóa bài viết này không?',
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: () => {
                        if (onDelete) onDelete(item.id);
                    }
                }
            ]
        );
    };

    // Xử lý Lưu chỉnh sửa bài viết
    const handleUpdatePost = async () => {
        if (!postContent.trim()) {
            Alert.alert('Lỗi', 'Nội dung bài viết không được để trống.');
            return;
        }

        const formData = new FormData();
        formData.append('post_id', item.id);
        formData.append('description', postContent);
        if (selectedServiceId) {
            formData.append('service_id', selectedServiceId);
        }

        if (postImage && postImage.startsWith('file://')) {
            const filename = postImage.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image/jpeg`;
            formData.append('image', { uri: postImage, name: filename, type });
        }

        setIsActionLoading(true);
        try {
            setIsEditModalVisible(false);
            Alert.alert('Thành công', 'Đã cập nhật bài viết thành công!');
            if (onUpdate) onUpdate(formData);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể cập nhật bài viết.');
        } finally {
            setIsActionLoading(false);
        }
    };
    // console.log('[ItemPost] Image path:', item.images);
    // console.log('[ItemPost] Image URL:', getSafeImageSource().uri);
    return (
        <View
            style={{
                backgroundColor: '#fff',
                padding: 15,
                marginVertical: 5,
                marginBottom: 10,
                borderRadius: 8,
            }}
        >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <TouchableOpacity onPress={handlePressProfile}>
                    <Text
                        style={{
                            fontWeight: 'bold',
                            fontSize: 15,
                            color: '#007AFF',
                        }}
                    >
                        {item.full_name || 'Provider Name'} {isOwner && '(Bài viết của bạn)'}
                    </Text>
                </TouchableOpacity>
                <Text
                    style={{
                        fontSize: 11,
                        color: '#888',
                    }}
                >
                    {item.created_at || ''}
                </Text>
            </View>

            {/* Khi click vào phần nội dung/ảnh: Chủ nhân sẽ hiện Modal Sửa, Khách sẽ vào trang Chi tiết/Đặt lịch */}
            <TouchableOpacity onPress={handlePressItem} style={{ marginTop: 10 }}>
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: 6,
                    }}
                >
                    {item.title || ''}
                </Text>

                <Text
                    style={{
                        color: '#444',
                        marginBottom: 10,
                    }}
                >
                    {item.description || ''}
                </Text>


                <AppImage
                    imagePath={item.images}
                    type="post"
                    style={{
                        width: '100%',
                        height: 180,
                        borderRadius: 6,
                        marginTop: 4,
                    }}
                />

            </TouchableOpacity>

            {/* KHU VỰC DÀNH CHO CHỦ SỞ HỮU: NÚT SỬA & XÓA */}
            {isOwner && (
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12, borderTopWidth: 1, borderTopColor: '#f1f1f1', paddingTop: 10 }}>
                    <TouchableOpacity
                        style={{ backgroundColor: '#ffc107', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, marginRight: 8 }}
                        onPress={() => setIsEditModalVisible(true)}
                    >
                        <Text style={{ color: '#333', fontWeight: 'bold', fontSize: 12 }}>✏️ Sửa bài viết</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{ backgroundColor: '#dc3545', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 }}
                        onPress={handleDeletePost}
                    >
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>🗑️ Xóa</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* MODAL CHỈNH SỬA BÀI VIẾT */}
            {/* Modal Tạo Bài Post kèm Chọn Dịch Vụ */}
            <Modal visible={isEditModalVisible} animationType="slide" transparent={true}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <View style={itemStyle.modalOverlay}>
                        <View style={[itemStyle.modalContent, { maxHeight: '90%' }]}>
                            <Text style={itemStyle.modalTitle}>Tạo bài viết quảng bá dịch vụ</Text>

                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 6, color: '#333' }}>1. Chọn dịch vụ liên quan (*):</Text>

                            {/* ScrollView CHỈ bao bọc danh sách dịch vụ để tự cuộn khi danh sách dài */}
                            <ScrollView
                                style={{ maxHeight: 150, borderWidth: 1, borderColor: '#eee', borderRadius: 6, marginBottom: 10, padding: 6 }}
                                showsVerticalScrollIndicator={true}
                                nestedScrollEnabled={true}
                                keyboardShouldPersistTaps="handled"
                            >
                                {myServices.length > 0 ? (
                                    myServices.map((srv) => (
                                        <TouchableOpacity
                                            key={srv.id}
                                            style={[
                                                itemStyle.serviceSelectItem,
                                                selectedServiceId === srv.id && itemStyle.serviceSelectActive
                                            ]}
                                            onPress={() => setSelectedServiceId(srv.id)}
                                        >
                                            <Text style={{ fontWeight: '600', color: selectedServiceId === srv.id ? '#007AFF' : '#333' }}>
                                                {selectedServiceId === srv.id ? '☑ ' : '☐ '} {srv.title} - {Number(srv.price).toLocaleString()} VNĐ
                                            </Text>
                                        </TouchableOpacity>
                                    ))
                                ) : (
                                    <Text style={{ color: '#e63946', fontSize: 12, marginBottom: 10, textAlign: 'center' }}>Bạn chưa có dịch vụ nào.</Text>
                                )}
                            </ScrollView>

                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginVertical: 4, color: '#333' }}>2. Nội dung mô tả bài viết (*):</Text>
                            <TextInput
                                style={[itemStyle.textArea, { height: 70, marginBottom: 8 }]}
                                placeholder="Nhập nội dung lôi cuốn..."
                                multiline
                                value={postContent}
                                onChangeText={setPostContent}
                            />

                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 4, color: '#333' }}>3. Hình ảnh minh họa:</Text>
                            <TouchableOpacity style={[itemStyle.pickImgBtn, { padding: 8, marginBottom: 8 }]} onPress={pickImage}>
                                <Text style={{ color: '#007AFF', fontSize: 13 }}>{postImage ? '🖼️ Đã chọn ảnh (Nhấn để đổi)' : '+ Thêm hình ảnh minh họa'}</Text>
                            </TouchableOpacity>

                            {postImage ? (
                                <AppImage
                                    imagePath={postImage}
                                    type="post"
                                    style={{
                                        width: '100%',
                                        height: 90,
                                        borderRadius: 6,
                                        marginBottom: 8,
                                    }}
                                />
                            ) : null}

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
                                <TouchableOpacity style={[itemStyle.modalBtn, { backgroundColor: '#ccc', padding: 10 }]} onPress={() => setIsEditModalVisible(false)}>
                                    <Text style={{ color: '#333', fontWeight: 'bold' }}>Hủy</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[itemStyle.modalBtn, { backgroundColor: '#007AFF', padding: 10 }]} onPress={handleUpdatePost}>
                                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Lưu bài</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
}