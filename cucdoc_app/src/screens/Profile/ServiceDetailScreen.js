// import React, { useState } from 'react';
// import { View, Text, Alert, Switch, TouchableOpacity, StyleSheet } from 'react-native';
// import { Image } from 'expo-image';
// import * as ImagePicker from 'expo-image-picker';
// import { useDispatch, useSelector } from 'react-redux';
// import CustomInput from '../../components/common/CustomInput';
// import CustomButton from '../../components/common/CustomButton';
// import { profileStyles } from './profileStyles';
// import { saveServiceWithImage, fetchServices } from '../../store/slices/profileSlice';

// export default function ServiceDetailScreen({ route, navigation }) {
//     const { service, userInfo } = route.params || {}; 
//     const dispatch = useDispatch();
//     const { isLoading } = useSelector((state) => state.profile);

//     const isEditing = !!service;

//     const [title, setTitle] = useState(service?.title || '');
//     const [price, setPrice] = useState(String(service?.price || ''));
//     const [description, setDescription] = useState(service?.description || '');
//     const [isActive, setIsActive] = useState(service?.status === 'active');
//     const [selectedImage, setSelectedImage] = useState(null);

//     const isLocked = service?.status === 'locked';

//     const pickImage = async () => {
//         let result = await ImagePicker.launchImageLibraryAsync({
//             mediaTypes: ImagePicker.MediaType,
//             allowsEditing: true,
//             aspect: [4, 3],
//             quality: 0.7,
//         });

//         if (!result.canceled) {
//             setSelectedImage(result.assets[0].uri);
//         }
//     };

//     const handleSave = async () => {
//         if (isLocked) {
//             Alert.alert('Cảnh báo', 'Dịch vụ này đã bị khóa do vi phạm chính sách.');
//             return;
//         }
//         if (!title || !price) {
//             Alert.alert('Lỗi', 'Vui lòng nhập tên dịch vụ và giá.');
//             return;
//         }

//         const formData = new FormData();
//         formData.append('provider_id', userInfo?.id || service?.provider_id);
//         formData.append('title', title);
//         formData.append('price', price);
//         formData.append('description', description);
//         formData.append('status', isActive ? 'active' : 'disabled');

//         if (isEditing) {
//             formData.append('service_id', service.id);
//         }

//         if (selectedImage) {
//             const filename = selectedImage.split('/').pop();
//             const match = /\.(\w+)$/.exec(filename);
//             const type = match ? `image/${match[1]}` : `image/jpeg`;

//             formData.append('image', {
//                 uri: selectedImage,
//                 name: filename,
//                 type: type,
//             });
//         }

//         // Dispatch action thông qua Redux Thunk
//         const resultAction = await dispatch(saveServiceWithImage(formData));

//         if (saveServiceWithImage.fulfilled.match(resultAction)) {
//             Alert.alert('Thành công', 'Lưu dịch vụ thành công!', [
//                 { 
//                     text: 'OK', 
//                     onPress: () => {
//                         // Refresh lại danh sách dịch vụ
//                         dispatch(fetchServices(userInfo?.id || service?.provider_id));
//                         navigation.goBack();
//                     } 
//                 }
//             ]);
//         } else {
//             Alert.alert('Thất bại', resultAction.payload || 'Không thể lưu dịch vụ.');
//         }
//     };

//     const imageSource = selectedImage 
//         ? { uri: selectedImage } 
//         : (service?.images ? { uri: `https://mc.com${service.images}` } : null);

//     return (
//         <View style={profileStyles.container}>
//             <Text style={profileStyles.headerTitle}>{isEditing ? 'Cập Nhật Dịch Vụ' : 'Thêm Dịch Vụ Mới'}</Text>

//             {isLocked && (
//                 <View style={[profileStyles.sectionCard, { backgroundColor: '#fce8e6' }]}>
//                     <Text style={{ color: '#c5221f', fontWeight: 'bold' }}>⚠️ Dịch vụ này đang bị Khóa (Locked) bởi Quản trị viên.</Text>
//                 </View>
//             )}

//             <CustomInput label="Tên dịch vụ *" value={title} onChangeText={setTitle} editable={!isLocked} />
//             <CustomInput label="Giá dịch vụ (VNĐ) *" value={price} onChangeText={setPrice} keyboardType="numeric" editable={!isLocked} />
//             <CustomInput label="Mô tả chi tiết" value={description} onChangeText={setDescription} editable={!isLocked} />

//             <View style={profileStyles.sectionCard}>
//                 <Text style={{ fontSize: 14, fontWeight: '600', marginBottom: 8 }}>Hình ảnh dịch vụ:</Text>
//                 <TouchableOpacity style={styles.imagePickerBtn} onPress={pickImage} disabled={isLocked}>
//                     {imageSource ? (
//                         <Image source={imageSource} style={styles.previewImage} />
//                     ) : (
//                         <Text style={{ color: '#666' }}>+ Chọn hình ảnh từ thư viện</Text>
//                     )}
//                 </TouchableOpacity>
//             </View>

//             <View style={[profileStyles.sectionCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//                 <Text style={{ fontSize: 16, fontWeight: '600' }}>Kích hoạt (Cho phép đặt dịch vụ):</Text>
//                 <Switch 
//                     value={isActive} 
//                     onValueChange={(val) => setIsActive(val)} 
//                     disabled={isLocked}
//                 />
//             </View>

//             {!isLocked && (
//                 <CustomButton title={isEditing ? 'Lưu Thay Đổi' : 'Tạo Dịch Vụ'} onPress={handleSave} isLoading={isLoading} />
//             )}
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     imagePickerBtn: {
//         height: 150,
//         borderWidth: 1,
//         borderColor: '#ddd',
//         borderRadius: 8,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#fff',
//         overflow: 'hidden',
//     },
//     previewImage: {
//         width: '100%',
//         height: '100%',
//     }
// });

import React, { useState } from 'react';
import { View, Text, Alert, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { profileStyles } from './profileStyles';
import { saveServiceWithImage, fetchServices } from '../../store/slices/profileSlice';

export default function ServiceDetailScreen({ route, navigation }) {
    const { service, userInfo } = route.params || {}; 
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.profile);

    const isEditing = !!service;

    const [title, setTitle] = useState(service?.title || '');
    const [price, setPrice] = useState(String(service?.price || ''));
    const [description, setDescription] = useState(service?.description || '');
    const [isActive, setIsActive] = useState(service?.status === 'active');
    const [selectedImage, setSelectedImage] = useState(null);

    const isLocked = service?.status === 'locked';

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaType,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
        }
    };

    const handleSave = async () => {
        if (isLocked) {
            Alert.alert('Cảnh báo', 'Dịch vụ này đã bị khóa do vi phạm chính sách.');
            return;
        }
        if (!title || !price) {
            Alert.alert('Lỗi', 'Vui lòng nhập tên dịch vụ và giá.');
            return;
        }

        const formData = new FormData();
        formData.append('provider_id', userInfo?.id || service?.provider_id);
        formData.append('title', title);
        formData.append('price', price);
        formData.append('description', description);
        formData.append('status', isActive ? 'active' : 'disabled');

        if (isEditing) {
            formData.append('service_id', service.id);
        }

        // Nếu người dùng chọn ảnh mới thì append file ảnh
        if (selectedImage) {
            const filename = selectedImage.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image/jpeg`;

            formData.append('image', {
                uri: selectedImage,
                name: filename,
                type: type,
            });
        } else if (!isEditing) {
            // Yêu cầu: Không có image thì lấy 1 image default để làm mặc định khi tạo mới
            formData.append('default_image', '/assets/images/service/default_service.png');
        }

        // Dispatch action thông qua Redux Thunk
        const resultAction = await dispatch(saveServiceWithImage(formData));

        if (saveServiceWithImage.fulfilled.match(resultAction)) {
            Alert.alert('Thành công', 'Lưu dịch vụ thành công!', [
                { 
                    text: 'OK', 
                    onPress: () => {
                        dispatch(fetchServices(userInfo?.id || service?.provider_id));
                        navigation.goBack();
                    } 
                }
            ]);
        } else {
            Alert.alert('Thất bại', resultAction.payload || 'Không thể lưu dịch vụ.');
        }
    };

    // Xác định nguồn ảnh để hiển thị: Ưu tiên ảnh vừa chọn -> Sau đó đến ảnh cũ từ server -> Cuối cùng là ảnh mặc định
    const getImageSource = () => {
        if (selectedImage) {
            return { uri: selectedImage };
        }
        if (service?.images) {
            // Kiểm tra xem chuỗi ảnh đã chứa http hay chưa để tránh lặp domain
            const imageBaseUrl = process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL;
            const imgUri = service.images.startsWith('http') 
                ? service.images 
                : `${imageBaseUrl}${service.images}`;
            return { uri: imgUri };
        }
        // Ảnh mặc định nếu không có cả ảnh cũ lẫn ảnh chọn mới
        return { uri: 'http://vin.cucdoc.com/assets/images/service/service_noimage.png' };
    };

    return (
        <View style={profileStyles.container}>
            <Text style={profileStyles.headerTitle}>{isEditing ? 'Cập Nhật Dịch Vụ' : 'Thêm Dịch Vụ Mới'}</Text>

            {isLocked && (
                <View style={[profileStyles.sectionCard, { backgroundColor: '#fce8e6' }]}>
                    <Text style={{ color: '#c5221f', fontWeight: 'bold' }}>⚠️ Dịch vụ này đang bị Khóa (Locked) bởi Quản trị viên.</Text>
                </View>
            )}

            <CustomInput label="Tên dịch vụ *" value={title} onChangeText={setTitle} editable={!isLocked} />
            <CustomInput label="Giá dịch vụ (VNĐ) *" value={price} onChangeText={setPrice} keyboardType="numeric" editable={!isLocked} />
            <CustomInput label="Mô tả chi tiết" value={description} onChangeText={setDescription} editable={!isLocked} />

            <View style={profileStyles.sectionCard}>
                <Text style={{ fontSize: 14, fontWeight: '600', marginBottom: 8 }}>Hình ảnh dịch vụ:</Text>
                <TouchableOpacity style={styles.imagePickerBtn} onPress={pickImage} disabled={isLocked}>
                    <Image source={getImageSource()} style={styles.previewImage} />
                    {!selectedImage && !service?.images && (
                        <View style={styles.overlayTextContainer}>
                            <Text style={{ color: '#fff', fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.4)', padding: 4 }}>+ Chọn hình ảnh</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            <View style={[profileStyles.sectionCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>Kích hoạt (Cho phép đặt dịch vụ):</Text>
                <Switch 
                    value={isActive} 
                    onValueChange={(val) => setIsActive(val)} 
                    disabled={isLocked}
                />
            </View>

            {!isLocked && (
                <CustomButton title={isEditing ? 'Lưu Thay Đổi' : 'Tạo Dịch Vụ'} onPress={handleSave} isLoading={isLoading} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    imagePickerBtn: {
        height: 180,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        overflow: 'hidden',
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    overlayTextContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    }
});