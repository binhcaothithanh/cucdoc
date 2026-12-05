

// import React, { useState, useEffect } from 'react';
// import { View, Text, Alert, Switch, TouchableOpacity, StyleSheet } from 'react-native';
// import { Image } from 'expo-image';
// import * as ImagePicker from 'expo-image-picker';
// import { useDispatch, useSelector } from 'react-redux';
// import CustomInput from '../../components/common/CustomInput';
// import CustomButton from '../../components/common/CustomButton';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer'; // Import component chuẩn
// import { profileStyles } from './profileStyles';
// import { saveServiceWithImage, fetchServices } from '../../store/slices/profileSlice';

// export default function EditServiceScreen({ route, navigation }) {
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

//     // const pickImage = async () => {
//     //     let result = await ImagePicker.launchImageLibraryAsync({
//     //         mediaTypes: ImagePicker.MediaType,
//     //         allowsEditing: true,
//     //         aspect: [4, 3],
//     //         quality: 0.7,
//     //     });

//     //     if (!result.canceled) {
//     //         setSelectedImage(result.assets[0].uri);
//     //     }
//     // };
//     // 1. Warm up permissions when entering the screen
//     useEffect(() => {
//         (async () => {
//             await ImagePicker.requestMediaLibraryPermissionsAsync();
//         })();
//     }, []);
//     const pickImage = async () => {
//         // 1. Explicitly request permissions first to avoid permission-check delays on tap
//         const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
//         if (!permissionResult.granted) {
//             Alert.alert('Quyền truy cập', 'Ứng dụng cần quyền truy cập thư viện ảnh để tiếp tục.');
//             return;
//         }

//         // 2. Launch immediately with zero-overhead configuration
//         let result = await ImagePicker.launchImageLibraryAsync({
//             mediaTypes: ['images'],
//             allowsEditing: false,
//             quality: 0.9, // Adding a slight compression trigger forces format transcoding on iOS
//             selectionLimit: 1,
//             preferredAssetRepresentationMode: ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible, // Forces JPEG output on iOS
//             presentationStyle: ImagePicker.UIImagePickerPresentationStyle.CURRENT_CONTEXT,
//         });


//         if (!result.canceled && result.assets && result.assets.length > 0) {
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


//         // console.log('FormData contents before dispatching ', formData);

//         if (isEditing) {
//             formData.append('service_id', service.id);
//         }

//         // Nếu người dùng chọn ảnh mới thì append file ảnh
//         if (selectedImage) {
//             const filename = selectedImage.split('/').pop();
//             const match = /\.(\w+)$/.exec(filename);
//             const type = match ? `image/${match[1]}` : `image/jpeg`;

//             formData.append('image', {
//                 uri: selectedImage,
//                 name: filename,
//                 type: type,
//             });
//         } else if (!isEditing) {
//             // Yêu cầu: Không có image thì lấy 1 image default để làm mặc định khi tạo mới
//             formData.append('default_image', '/assets/images/service/default_service.png');
//         }

//         // Dispatch action thông qua Redux Thunk
//         const resultAction = await dispatch(saveServiceWithImage(formData));

//         if (saveServiceWithImage.fulfilled.match(resultAction)) {
//             dispatch(fetchServices(userInfo?.id || service?.provider_id));
//             navigation.goBack();
//             // Alert.alert('Thành công', 'Lưu dịch vụ thành công!', [
//             //     {
//             //         text: 'OK',
//             //         onPress: () => {
//             //             dispatch(fetchServices(userInfo?.id || service?.provider_id));
//             //             navigation.goBack();
//             //         }
//             //     }
//             // ]);
//         } else {
//             Alert.alert('Thất bại', resultAction.payload || 'Không thể lưu dịch vụ.');
//         }
//     };

//     // Xác định nguồn ảnh để hiển thị: Ưu tiên ảnh vừa chọn -> Sau đó đến ảnh cũ từ server -> Cuối cùng là ảnh mặc định
//     const getImageSource = () => {
//         if (selectedImage) {
//             return { uri: selectedImage };
//         }
//         if (service?.images) {
//             // Kiểm tra xem chuỗi ảnh đã chứa http hay chưa để tránh lặp domain
//             const imageBaseUrl = process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL;
//             const imgUri = service.images.startsWith('http')
//                 ? service.images
//                 : `${imageBaseUrl}${service.images}`;
//             return { uri: imgUri };
//         }
//         // Ảnh mặc định nếu không có cả ảnh cũ lẫn ảnh chọn mới
//         return { uri: 'http://vin.cucdoc.com/assets/images/service/service_noimage.png' };
//     };

//     return (
//         <SafeAreaContainer style={profileStyles.safeAreaContainer}>
//             <View style={profileStyles.container}>
//                 <Text style={profileStyles.headerTitle}>{isEditing ? 'Cập Nhật Dịch Vụ' : 'Thêm Dịch Vụ Mới'}</Text>

//                 {isLocked && (
//                     <View style={[profileStyles.sectionCard, { backgroundColor: '#fce8e6' }]}>
//                         <Text style={{ color: '#c5221f', fontWeight: 'bold' }}>⚠️ Dịch vụ này đang bị Khóa (Locked) bởi Quản trị viên.</Text>
//                     </View>
//                 )}

//                 <CustomInput label="Tên dịch vụ *" value={title} onChangeText={setTitle} editable={!isLocked} />
//                 <CustomInput label="Giá dịch vụ (VNĐ) *" value={price} onChangeText={setPrice} keyboardType="numeric" editable={!isLocked} />
//                 <CustomInput label="Mô tả chi tiết" value={description} onChangeText={setDescription} editable={!isLocked} />

//                 <View style={profileStyles.sectionCard}>
//                     <Text style={{ fontSize: 14, fontWeight: '600', marginBottom: 8 }}>Hình ảnh dịch vụ:</Text>
//                     <TouchableOpacity style={styles.imagePickerBtn} onPress={pickImage} disabled={isLocked}>
//                         <Image source={getImageSource()} style={styles.previewImage} />
//                         {!selectedImage && !service?.images && (
//                             <View style={styles.overlayTextContainer}>
//                                 <Text style={{ color: '#fff', fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.4)', padding: 4 }}>+ Chọn hình ảnh</Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>
//                 </View>

//                 <View style={[profileStyles.sectionCard, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
//                     <Text style={{ fontSize: 16, fontWeight: '600' }}>Kích hoạt (Cho phép đặt dịch vụ):</Text>
//                     <Switch
//                         value={isActive}
//                         onValueChange={(val) => setIsActive(val)}
//                         disabled={isLocked}
//                     />
//                 </View>

//                 {!isLocked && (
//                     <CustomButton title={isEditing ? 'Lưu Thay Đổi' : 'Tạo Dịch Vụ'} onPress={handleSave} isLoading={isLoading} />
//                 )}
//             </View>
//         </SafeAreaContainer>
//     );
// }

// const styles = StyleSheet.create({
//     imagePickerBtn: {
//         height: 180,
//         borderWidth: 1,
//         borderColor: '#ddd',
//         borderRadius: 8,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#f0f0f0',
//         overflow: 'hidden',
//     },
//     previewImage: {
//         width: '100%',
//         height: '100%',
//     },
//     overlayTextContainer: {
//         position: 'absolute',
//         justifyContent: 'center',
//         alignItems: 'center',
//     }
// });



import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Alert,
    Switch,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch, useSelector } from 'react-redux';

import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';

import {
    styles as Styles,
    SERVICE_SWITCH_TRACK,
} from './Style';

import {
    saveServiceWithImage,
    fetchServices,
} from '../../store/slices/profileSlice';

const DEFAULT_IMAGE =
    'http://vin.cucdoc.com/assets/images/service/service_noimage.png';

export default function EditServiceScreen({ route, navigation }) {
    const { service, userInfo } = route.params || {};
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.profile);

    const isEditing = Boolean(service);
    const isLocked = service?.status === 'locked';

    const [title, setTitle] = useState(service?.title || '');
    const [price, setPrice] = useState(
        service?.price != null ? String(service.price) : ''
    );
    const [description, setDescription] = useState(
        service?.description || ''
    );
    const [isActive, setIsActive] = useState(
        service?.status === 'active'
    );
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        ImagePicker.requestMediaLibraryPermissionsAsync();
    }, []);

    const pickImage = async () => {
        if (isLocked) return;

        try {
            const permission =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Quyền truy cập',
                    'Ứng dụng cần quyền truy cập thư viện ảnh để tiếp tục.'
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: false,
                quality: 0.9,
                selectionLimit: 1,
                preferredAssetRepresentationMode:
                    ImagePicker.UIImagePickerPreferredAssetRepresentationMode
                        .Compatible,
                presentationStyle:
                    ImagePicker.UIImagePickerPresentationStyle.CURRENT_CONTEXT,
            });

            if (!result.canceled && result.assets?.length > 0) {
                setSelectedImage(result.assets[0].uri);
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể mở thư viện ảnh.');
        }
    };

    const getImageSource = () => {
        if (selectedImage) {
            return { uri: selectedImage };
        }

        if (service?.images) {
            const image = service.images;
            const baseUrl =
                process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL || '';

            return {
                uri: image.startsWith('http')
                    ? image
                    : `${baseUrl}${image}`,
            };
        }

        return { uri: DEFAULT_IMAGE };
    };

    const handleSave = async () => {
        if (isLocked) {
            Alert.alert(
                'Cảnh báo',
                'Dịch vụ này đã bị khóa bởi quản trị viên.'
            );
            return;
        }

        if (!title.trim() || !price.trim()) {
            Alert.alert(
                'Thiếu thông tin',
                'Vui lòng nhập tên dịch vụ và giá.'
            );
            return;
        }

        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            Alert.alert(
                'Giá không hợp lệ',
                'Vui lòng nhập mức giá lớn hơn 0.'
            );
            return;
        }

        const user_id = userInfo?.id || service?.user_id;

        if (!user_id) {
            Alert.alert(
                'Lỗi',
                'Không xác định được tài khoản cung cấp dịch vụ.'
            );
            return;
        }

        const formData = new FormData();

        formData.append('user_id', String(user_id));
        formData.append('title', title.trim());
        formData.append('price', String(numericPrice));
        formData.append('description', description.trim());
        formData.append('status', isActive ? 'active' : 'disabled');

        if (isEditing) {
            formData.append('service_id', String(service.id));
        }

        if (selectedImage) {
            const filename =
                selectedImage.split('/').pop() || 'service-image.jpg';
            const match = /\.(\w+)$/.exec(filename);
            const extension = match?.[1]?.toLowerCase() || 'jpg';

            formData.append('image', {
                uri: selectedImage,
                name: filename,
                type:
                    extension === 'jpg'
                        ? 'image/jpeg'
                        : `image/${extension}`,
            });
        } else if (!isEditing) {
            formData.append(
                'default_image',
                '/assets/images/service/default_service.png'
            );
        }

        try {
            const resultAction = await dispatch(
                saveServiceWithImage(formData)
            );

            if (saveServiceWithImage.fulfilled.match(resultAction)) {
                await dispatch(fetchServices(user_id));
                navigation.goBack();
            } else {
                Alert.alert(
                    'Thất bại',
                    resultAction.payload || 'Không thể lưu dịch vụ.'
                );
            }
        } catch (error) {
            Alert.alert(
                'Lỗi',
                'Đã xảy ra lỗi khi lưu dịch vụ. Vui lòng thử lại.'
            );
        }
    };

    return (
        <SafeAreaContainer style={Styles.safeAreaContainer}>
            <ScrollView
                style={Styles.editServiceScroll}
                contentContainerStyle={Styles.editServiceContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <Text style={Styles.editServiceHeader}>
                    {isEditing ? 'Cập nhật dịch vụ' : 'Thêm dịch vụ mới'}
                </Text>

                <Text style={Styles.editServiceSubtitle}>
                    Quản lý thông tin và hình ảnh dịch vụ của bạn.
                </Text>

                {isLocked && (
                    <View style={Styles.editServiceLockedCard}>
                        <Text style={Styles.editServiceLockedTitle}>
                            ⚠️ Dịch vụ đang bị khóa
                        </Text>
                        <Text style={Styles.editServiceLockedText}>
                            Dịch vụ này đã bị quản trị viên khóa. Bạn không thể
                            chỉnh sửa hoặc kích hoạt lại.
                        </Text>
                    </View>
                )}

                <View style={Styles.editServiceCard}>
                    <Text style={Styles.editServiceSectionTitle}>
                        Thông tin dịch vụ
                    </Text>

                    <CustomInput
                        label="Tên dịch vụ *"
                        value={title}
                        onChangeText={setTitle}
                        editable={!isLocked}
                    />

                    <CustomInput
                        label="Giá dịch vụ (VNĐ) *"
                        value={price}
                        onChangeText={setPrice}
                        keyboardType="numeric"
                        editable={!isLocked}
                    />

                    <CustomInput
                        label="Mô tả chi tiết"
                        value={description}
                        onChangeText={setDescription}
                        editable={!isLocked}
                    />
                </View>

                <View style={Styles.editServiceCard}>
                    <Text style={Styles.editServiceSectionTitle}>
                        Hình ảnh dịch vụ
                    </Text>

                    <TouchableOpacity
                        style={Styles.editServiceImagePicker}
                        onPress={pickImage}
                        disabled={isLocked}
                        activeOpacity={0.8}
                    >
                        <Image
                            source={getImageSource()}
                            style={Styles.editServicePreviewImage}
                            contentFit="cover"
                            transition={200}
                        />

                        {!selectedImage && !service?.images && (
                            <View style={Styles.editServiceImageOverlay}>
                                <Text style={Styles.editServiceImageOverlayText}>
                                    + Chọn hình ảnh
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <Text style={Styles.editServiceHint}>
                        Chọn ảnh rõ nét để khách hàng dễ nhận biết dịch vụ.
                    </Text>
                </View>

                <View style={Styles.editServiceStatusCard}>
                    <View style={Styles.editServiceStatusInfo}>
                        <Text style={Styles.editServiceStatusTitle}>
                            Kích hoạt dịch vụ
                        </Text>
                        <Text style={Styles.editServiceStatusDescription}>
                            {isActive
                                ? 'Khách hàng có thể đặt dịch vụ.'
                                : 'Dịch vụ hiện chưa cho phép đặt.'}
                        </Text>
                    </View>

                    <Switch
                        value={isActive}
                        onValueChange={setIsActive}
                        disabled={isLocked}
                        trackColor={SERVICE_SWITCH_TRACK}
                        thumbColor={
                            isActive ? '#E63946' : '#F4F3F4'
                        }
                    />
                </View>

                {!isLocked && (
                    <CustomButton
                        title={isEditing ? 'Lưu thay đổi' : 'Tạo dịch vụ'}
                        onPress={handleSave}
                        isLoading={isLoading}
                    />
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}
