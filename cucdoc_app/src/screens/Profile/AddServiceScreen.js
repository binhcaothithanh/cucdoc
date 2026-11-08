
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
// import { Image } from 'expo-image';
// import * as ImagePicker from 'expo-image-picker';
import AppImage from '../../components/common/AppImage';
import useAppImagePicker from '../../hooks/useAppImagePicker';

import { useDispatch, useSelector } from 'react-redux';

import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { addNewService } from '../../store/slices/profileSlice';
import { styles as Styles } from './Style';

export default function AddServiceScreen({ navigation }) {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.profile);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  // const [imageUri, setImageUri] = useState(null);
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

  // useEffect(() => {
  //   ImagePicker.requestMediaLibraryPermissionsAsync();
  // }, []);

  const handlePickImage = async () => {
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
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể mở thư viện ảnh.');
    }
  };

  const handleSaveNewService = async () => {
    if (!title.trim() || !price.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tên dịch vụ và giá tiền.'
      );
      return;
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      Alert.alert(
        'Giá không hợp lệ',
        'Vui lòng nhập giá lớn hơn 0.'
      );
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('price', String(numericPrice));

    if (postImage) {
      const filename = postImage.split('/').pop() || 'service-image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const extension = match?.[1]?.toLowerCase() || 'jpg';

      formData.append('image', {
        uri: postImage,
        name: filename,
        type: extension === 'jpg' ? 'image/jpeg' : `image/${extension}`,
      });
    }

    try {
      const resultAction = await dispatch(addNewService(formData));

      if (addNewService.fulfilled.match(resultAction)) {
        Alert.alert(
          'Thành công',
          'Đã thêm dịch vụ mới thành công!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        Alert.alert(
          'Thất bại',
          resultAction.payload || 'Không thể tạo dịch vụ.'
        );
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Đã xảy ra lỗi khi tạo dịch vụ.');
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
          Thêm dịch vụ mới
        </Text>

        <Text style={Styles.editServiceSubtitle}>
          Cung cấp thông tin rõ ràng để khách hàng dễ lựa chọn dịch vụ.
        </Text>

        <View style={Styles.editServiceCard}>
          <Text style={Styles.editServiceSectionTitle}>
            Thông tin dịch vụ
          </Text>

          <Text style={Styles.addServiceFieldLabel}>
            Tên dịch vụ *
          </Text>
          <TextInput
            style={Styles.addServiceInput}
            placeholder="Nhập tên dịch vụ"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
            maxLength={150}
          />

          <Text style={Styles.addServiceFieldLabel}>
            Giá dịch vụ (VNĐ) *
          </Text>
          <TextInput
            style={Styles.addServiceInput}
            placeholder="Ví dụ: 150000"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <Text style={Styles.addServiceFieldLabel}>
            Mô tả chi tiết
          </Text>
          <TextInput
            style={[
              Styles.addServiceInput,
              Styles.addServiceDescriptionInput,
            ]}
            placeholder="Mô tả chi tiết dịch vụ..."
            placeholderTextColor="#94A3B8"
            multiline
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
          />
          {/* </View>

        <View style={Styles.editServiceCard}> */}
          <Text style={Styles.addServiceFieldLabel}>
            Hình ảnh dịch vụ
          </Text>



          <TouchableOpacity
            style={Styles.pickImgBtn}
            onPress={pickImage}
            disabled={isPicking}
          >
            {isPicking ? (
              <ActivityIndicator color="#007AFF" />
            ) : (
              <View>
                {postImage && (
                  <AppImage
                    imagePath={postImage}
                    type="post"
                    style={Styles.previewThumb}
                  />
                )}
                <Text style={{ color: '#007AFF' }}>
                  {postImage
                    ? '🖼️ Đã chọn ảnh (Nhấn để đổi)'
                    : '+ Thêm hình ảnh minh họa'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            Styles.addServiceSaveButton,
            isLoading && Styles.addServiceSaveButtonDisabled,
          ]}
          onPress={handleSaveNewService}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={Styles.addServiceSaveButtonText}>
              Xác nhận tạo mới
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaContainer>
  );
}
