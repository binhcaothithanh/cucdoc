import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Modal, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWallFeed, createWallPost } from '../../store/slices/wallSlice';
import { fetchServices } from '../../store/slices/profileSlice'; // Lấy danh sách dịch vụ của tôi
import { wallStyles } from './wallStyle';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import ItemPost from '../../components/zones/itemPost/itemPost'; // wrong
import ItemPost from '../../components/zones/itemPost/ItemPost';
export default function WallScreen({ navigation }) {
    const dispatch = useDispatch();
    const { feedServices, isLoading } = useSelector((state) => state.wall);
    const userInfo = useSelector((state) => state.auth.userInfo);
    // const myServices = useSelector((state) => state.profile.services || []);

    // const [isModalVisible, setIsModalVisible] = useState(false);
    // const [postContent, setPostContent] = useState('');
    // const [postImage, setPostImage] = useState(null);
    // const [selectedServiceId, setSelectedServiceId] = useState(null); // Lưu service được chọn

    useEffect(() => {
        dispatch(fetchWallFeed());
        if (userInfo?.id) {
            dispatch(fetchServices(userInfo.id)); // Tải danh sách dịch vụ để gán vào bài post
        } else {
            Alert.alert('Lỗi', 'Không thể lấy thông tin người dùng. Vui lòng đăng nhập lại.');
            // console.log('userinfo is null or undefined:', userInfo);
        }
        // console.log('WallScreen useEffect executed. feedServices:', feedServices);
    }, [dispatch, userInfo]);

    // const pickImage = async () => {
    //     let result = await ImagePicker.launchImageLibraryAsync({
    //         mediaTypes: ImagePicker.MediaType,
    //         allowsEditing: true,
    //         quality: 0.7,
    //     });
    //     if (!result.canceled) {
    //         setPostImage(result.assets[0].uri);
    //     }
    // };

    // const handleCreatePost = async () => {
    //     if (!postContent.trim()) {
    //         Alert.alert('Lỗi', 'Vui lòng nhập nội dung mô tả cho bài viết.');
    //         return;
    //     }
    //     if (!selectedServiceId) {
    //         Alert.alert('Lỗi', 'Vui lòng chọn dịch vụ tương ứng để gắn vào bài viết.');
    //         return;
    //     }

    //     const formData = new FormData();
    //     formData.append('description', postContent);
    //     formData.append('service_id', selectedServiceId); // Gửi kèm service_id lên API

    //     if (postImage) {
    //         const filename = postImage.split('/').pop();
    //         const match = /\.(\w+)$/.exec(filename);
    //         const type = match ? `image/${match[1]}` : `image/jpeg`;
    //         formData.append('image', { uri: postImage, name: filename, type });
    //     }

    //     const resultAction = await dispatch(createWallPost(formData));
    //     console.log('handleCreatePost resultAction:', resultAction);
    //     if (createWallPost.fulfilled.match(resultAction)) {
    //         Alert.alert('Thành công', 'Đăng bài viết dịch vụ thành công!');
    //         setIsModalVisible(false);
    //         setPostContent('');
    //         setPostImage(null);
    //         setSelectedServiceId(null);
    //         dispatch(fetchWallFeed());
    //     } else {
    //         Alert.alert('Thất bại', resultAction.payload || 'Không thể đăng bài.');
    //     }
    // };


    return (
        <SafeAreaContainer style={wallStyles.safeAreaContainer}>
            <View style={wallStyles.container}>
                {
                    isLoading && feedServices.length === 0 ? (
                        <View>
                            <Text>is loading and feedserviece length = 0</Text>
                            <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
                        </View>
                    ) : (
                        <FlatList
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 600 }} data={feedServices}
                            keyExtractor={(item, index) => `${item.author_id}_${item.id}_${index}`}

                            renderItem={({ item }) => <ItemPost item={item} navigation={navigation} />}
                        />
                    )
                }
            </View>
        </SafeAreaContainer>
    );
}