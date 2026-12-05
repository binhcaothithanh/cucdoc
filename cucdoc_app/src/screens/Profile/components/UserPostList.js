
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    ActivityIndicator,
    Alert,
    ScrollView
} from 'react-native';
import { Send } from 'lucide-react-native';
// import { Image } from 'expo-image';
// import * as ImagePicker from 'expo-image-picker';
import AppImage from '../../../components/common/AppImage';
import useAppImagePicker from '../../../hooks/useAppImagePicker';
import { useDispatch, useSelector } from 'react-redux';
import { createWallPost } from '../../../store/slices/newsSlice';
import { fetchServices } from '../../../store/slices/profileSlice';

import { Styles } from './Style';
import ItemPost from '../../../components/zones/itemPost/ItemPost';

export default function UserPostList({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    const myServices = useSelector((state) => state.profile.services || []);
    const myPosts = useSelector((state) => state.news.myPosts || []);
    const isPostLoading = useSelector((state) => state.news.isLoading);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [postContent, setPostContent] = useState('');
    // const [postImage, setPostImage] = useState(null);
    const {
        imageUri: postImage,
        setImageUri: setPostImage,
        pickImage,
        clearImage,
        isPicking,
    } = useAppImagePicker({
        allowsEditing: false,
        quality: 0.9,
        selectionLimit: 1,
    });

    const [selectedServiceId, setSelectedServiceId] = useState(null);

    useEffect(() => {
        if (userInfo?.id && (!myServices || myServices.length === 0)) {
            dispatch(fetchServices());
        }
    }, [dispatch, userInfo?.id]);


    const handleCreatePost = async () => {
        if (!postContent.trim()) {
            Alert.alert('Lỗi', 'Vui lòng nhập nội dung mô tả cho bài viết.');
            return;
        }
        if (!selectedServiceId) {
            Alert.alert('Lỗi', 'Vui lòng chọn dịch vụ tương ứng để gắn vào bài viết.');
            return;
        }

        const formData = new FormData();
        formData.append('content', postContent);
        formData.append('service_id', selectedServiceId);

        if (postImage) {
            const filename = postImage.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image/jpeg`;
            formData.append('image', { uri: postImage, name: filename, type });
        }

        const resultAction = await dispatch(createWallPost({
            formData,
            preview: {
                author_id: userInfo?.id,
                author_name: userInfo?.full_name || 'Bạn',
                service_id: selectedServiceId,
                feed_type: 'post',
                title: postContent.slice(0, 250),
                content: postContent,
                image: postImage,
                created_at: new Date().toISOString(),
            },
        }));
        if (createWallPost.fulfilled.match(resultAction)) {
            Alert.alert('Thành công', 'Đăng bài viết dịch vụ thành công!');
            setIsModalVisible(false);
            setPostContent('');
            setPostImage(null);
            setSelectedServiceId(null);
        } else {
            Alert.alert('Thất bại', resultAction.payload || 'Không thể đăng bài.');
        }
    };

    return (
        <View style={Styles.screenContainer}>
            {userInfo?.status !== 'banned' && (
                <TouchableOpacity style={Styles.openModalBtn} onPress={() => setIsModalVisible(true)}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                        Đăng bài viết
                    </Text>
                    <Send size={21} color="white" />
                </TouchableOpacity>
            )}
            <ScrollView>
                {isPostLoading && (!myPosts || myPosts.length === 0) ? (
                    <View style={{ paddingVertical: 20, alignItems: 'center' }}>
                        <ActivityIndicator size="large" color="#007AFF" />
                    </View>
                ) : myPosts && myPosts.length > 0 ? (
                    /* THAY THẾ FLATLIST BẰNG MAP ĐỂ TRÁNH LỖI LỒNG SCROLLVIEW */
                    <View>
                        {myPosts.map((item, index) => (
                            <ItemPost
                                key={`${item.author_id}_${item.id}_${index}`}
                                item={item}
                                navigation={navigation}
                            />
                        ))}
                    </View>
                ) : (
                    <Text style={{ textAlign: 'center', color: '#888', fontStyle: 'italic', marginVertical: 20 }}>
                        Bạn chưa có bài đăng nào. Hãy bấm đăng bài ngay!
                    </Text>
                )}
            </ScrollView>
            {/* Modal Tạo Bài Post */}
            <Modal visible={isModalVisible && userInfo?.status !== "banned"} animationType="slide" transparent={true}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <View style={Styles.modalOverlay}>
                        <View style={[Styles.modalContent, { maxHeight: '85%' }]}>
                            <Text style={Styles.modalTitle}>Tạo bài viết quảng bá dịch vụ</Text>

                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                keyboardShouldPersistTaps="handled"
                                contentContainerStyle={{ paddingBottom: 20 }}
                            >
                                <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 6, color: '#333' }}>
                                    1. Chọn dịch vụ liên quan (*):
                                </Text>
                                {myServices.length > 0 ? (
                                    myServices.map((srv) => (
                                        <TouchableOpacity
                                            key={srv.id}
                                            style={[
                                                Styles.serviceSelectItem,
                                                selectedServiceId === srv.id && Styles.serviceSelectActive
                                            ]}
                                            onPress={() => setSelectedServiceId(srv.id)}
                                        >
                                            <Text style={{ fontWeight: '600', color: selectedServiceId === srv.id ? '#007AFF' : '#333' }}>
                                                {selectedServiceId === srv.id ? '☑ ' : '☐ '} {srv.title} - {Number(srv.price).toLocaleString()} VNĐ
                                            </Text>
                                        </TouchableOpacity>
                                    ))
                                ) : (
                                    <Text style={{ color: '#e63946', fontSize: 12, marginBottom: 10 }}>
                                        Bạn chưa có dịch vụ nào. Vui lòng tạo dịch vụ ở trang cá nhân trước!
                                    </Text>
                                )}

                                <Text style={{ fontSize: 13, fontWeight: 'bold', marginVertical: 6, color: '#333' }}>
                                    2. Nội dung mô tả bài viết (*):
                                </Text>
                                <TextInput
                                    style={Styles.textArea}
                                    placeholder="Nhập nội dung lôi cuốn để khách hàng đặt dịch vụ..."
                                    multiline
                                    numberOfLines={2}
                                    value={postContent}
                                    onChangeText={setPostContent}
                                />

                                <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 6, color: '#333' }}>
                                    3. Hình ảnh minh họa:
                                </Text>
                                {/* <TouchableOpacity style={Styles.pickImgBtn} onPress={pickImage}>
                                    <Text style={{ color: '#007AFF' }}>
                                        {postImage ? '🖼️ Đã chọn ảnh (Nhấn để đổi)' : '+ Thêm hình ảnh minh họa'}
                                    </Text>
                                </TouchableOpacity> */}
                                <TouchableOpacity
                                    style={Styles.pickImgBtn}
                                    onPress={pickImage}
                                    disabled={isPicking}
                                >
                                    {isPicking ? (
                                        <ActivityIndicator color="#007AFF" />
                                    ) : (
                                        <Text style={{ color: '#007AFF' }}>
                                            {postImage
                                                ? '🖼️ Đã chọn ảnh (Nhấn để đổi)'
                                                : '+ Thêm hình ảnh minh họa'}
                                        </Text>
                                    )}
                                </TouchableOpacity>

                                {/* {postImage && <Image source={{ uri: postImage }} style={Styles.previewThumb} />} */}
                                {postImage && (
                                    <AppImage
                                        imagePath={postImage}
                                        type="post"
                                        style={Styles.previewThumb}
                                    />
                                )}
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
                                    <TouchableOpacity style={[Styles.modalBtn, { backgroundColor: '#ccc' }]} onPress={() => setIsModalVisible(false)}>
                                        <Text style={{ color: '#333' }}>Hủy</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={[Styles.modalBtn, { backgroundColor: '#007AFF' }]} onPress={handleCreatePost}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Đăng bài</Text>
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
}