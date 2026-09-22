import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Modal, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { Send } from 'lucide-react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { createWallPost } from '../../../store/slices/wallSlice';
import { fetchServices } from '../../../store/slices/profileSlice'; // Lấy danh sách dịch vụ của tôi
import { fetchMyPosts, isLoading } from '../../../store/slices/newsSlice'; // Lấy danh sách bài post của tôi

import { Styles } from './Style';
import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
// import ItemPost from '../../components/zones/itemPost/itemPost'; // wrong
import ItemPost from '../../../components/zones/itemPost/ItemPost';
export default function UserPost({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    const myServices = useSelector((state) => state.profile.services || []);
    const myPosts = useSelector((state) => state.news.myPosts || []);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [postContent, setPostContent] = useState('');
    const [postImage, setPostImage] = useState(null);
    const [selectedServiceId, setSelectedServiceId] = useState(null); // Lưu service được chọn
    // console.log('myPosts already fetched:', myPosts);

    // useEffect(() => {
    //     dispatch(fetchWallFeed());
    //     if (userInfo?.id) {
    //         dispatch(fetchServices(userInfo.id)); // Tải danh sách dịch vụ để gán vào bài post
    //     } else {
    //         Alert.alert('Lỗi', 'Không thể lấy thông tin người dùng. Vui lòng đăng nhập lại.');
    //         console.log('userinfo is null or undefined:', userInfo);
    //     }
    // }, [dispatch, userInfo]);

    useEffect(() => {
        // Only fetch if Redux does not have the feed yet
        if (!myPosts || myPosts.length === 0) {
            console.log('myPosts is empty, fetching my posts for userId:', userInfo?.id);
            dispatch(fetchMyPosts(userInfo.id));
        }
        else {
            console.log('myPosts already fetched:', myPosts);
        }
        // Only fetch services if Redux does not have them yet
        if (userInfo?.id) {
            if (!myServices || myServices.length === 0) {
                dispatch(fetchServices(userInfo.id));
            }
        } else {
            console.log('userinfo is null or undefined:', userInfo);
        }
    }, [dispatch, userInfo?.id]);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaType,
            allowsEditing: true,
            quality: 0.7,
        });
        if (!result.canceled) {
            setPostImage(result.assets[0].uri);
        }
    };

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
        formData.append('description', postContent);
        formData.append('service_id', selectedServiceId); // Gửi kèm service_id lên API

        if (postImage) {
            const filename = postImage.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image/jpeg`;
            formData.append('image', { uri: postImage, name: filename, type });
        }

        const resultAction = await dispatch(createWallPost(formData));
        console.log('handleCreatePost resultAction:', resultAction);
        if (createWallPost.fulfilled.match(resultAction)) {
            Alert.alert('Thành công', 'Đăng bài viết dịch vụ thành công!');
            setIsModalVisible(false);
            setPostContent('');
            setPostImage(null);
            setSelectedServiceId(null);
            // dispatch(fetchWallFeed());
        } else {
            Alert.alert('Thất bại', resultAction.payload || 'Không thể đăng bài.');
        }
    };

    return (
        <View style={{ paddingHorizontal: 10, marginTop: 10 }}>
            <TouchableOpacity style={Styles.openModalBtn} onPress={() => setIsModalVisible(true)}>
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                    Post news...</Text>
                <Send size={21} color="white" />
            </TouchableOpacity>

            {
                isLoading && fetchMyPosts.length === 0 ? (
                    <View>
                        <Text>is loading and feedserviece length = 0</Text>
                        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
                    </View>
                ) : (
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 600 }} data={myPosts}
                        keyExtractor={(item, index) => `${item.author_id}_${item.id}_${index}`}

                        renderItem={({ item }) => <ItemPost item={item} navigation={navigation} />}
                    />
                )
            }

            {/* Modal Tạo Bài Post kèm Chọn Dịch Vụ */}
            <Modal visible={isModalVisible} animationType="slide" transparent={true}>
                <View style={Styles.modalOverlay}>
                    <View style={[Styles.modalContent, { maxHeight: '85%' }]}>
                        <Text style={Styles.modalTitle}>Tạo bài viết quảng bá dịch vụ</Text>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 6, color: '#333' }}>1. Chọn dịch vụ liên quan (*):</Text>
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
                                <Text style={{ color: '#e63946', fontSize: 12, marginBottom: 10 }}>Bạn chưa có dịch vụ nào. Vui lòng tạo dịch vụ ở trang cá nhân trước!</Text>
                            )}

                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginVertical: 6, color: '#333' }}>2. Nội dung mô tả bài viết (*):</Text>
                            <TextInput
                                style={Styles.textArea}
                                placeholder="Nhập nội dung lôi cuốn để khách hàng đặt dịch vụ..."
                                multiline
                                numberOfLines={4}
                                value={postContent}
                                onChangeText={setPostContent}
                            />

                            <Text style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 6, color: '#333' }}>3. Hình ảnh minh họa:</Text>
                            <TouchableOpacity style={Styles.pickImgBtn} onPress={pickImage}>
                                <Text style={{ color: '#007AFF' }}>{postImage ? '🖼️ Đã chọn ảnh (Nhấn để đổi)' : '+ Thêm hình ảnh minh họa'}</Text>
                            </TouchableOpacity>

                            {postImage && <Image source={{ uri: postImage }} style={Styles.previewThumb} />}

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
            </Modal>
        </View >
    );
}
