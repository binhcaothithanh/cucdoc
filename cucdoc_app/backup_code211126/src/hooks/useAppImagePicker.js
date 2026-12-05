
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function useAppImagePicker({
    initialImage = null,
    allowsEditing = false,
    quality = 0.9,
    aspect = null,
    selectionLimit = 1,
    mediaTypes = ['images'],
    onImagePicked,
} = {}) {
    const [imageUri, setImageUri] = useState(initialImage);
    const [permissionStatus, setPermissionStatus] = useState(null);
    const [isPicking, setIsPicking] = useState(false);

    // ==========================================
    // REQUEST MEDIA LIBRARY PERMISSION
    // ==========================================

    useEffect(() => {
        let isMounted = true;

        const requestPermission = async () => {
            try {
                const permission =
                    await ImagePicker.requestMediaLibraryPermissionsAsync();

                if (isMounted) {
                    setPermissionStatus(permission.status);
                }
            } catch (error) {
                console.warn(
                    '[useAppImagePicker] Permission error:',
                    error
                );

                if (isMounted) {
                    setPermissionStatus('error');
                }
            }
        };

        requestPermission();

        return () => {
            isMounted = false;
        };
    }, []);

    // ==========================================
    // PICK IMAGE
    // ==========================================

    const pickImage = useCallback(async () => {
        if (isPicking) {
            return null;
        }

        try {
            setIsPicking(true);

            // Kiểm tra quyền hiện tại.
            let permission =
                await ImagePicker.getMediaLibraryPermissionsAsync();

            // Nếu chưa được cấp quyền, yêu cầu lại.
            if (!permission.granted) {
                permission =
                    await ImagePicker.requestMediaLibraryPermissionsAsync();
            }

            setPermissionStatus(permission.status);

            if (!permission.granted) {
                Alert.alert(
                    'Quyền truy cập ảnh',
                    'Ứng dụng cần quyền truy cập thư viện ảnh để bạn chọn hình ảnh.',
                    [{ text: 'Đã hiểu' }]
                );

                return null;
            }

            // Mở thư viện ảnh.
            const result =
                await ImagePicker.launchImageLibraryAsync({
                    mediaTypes,
                    allowsEditing,
                    quality,
                    selectionLimit,
                    ...(aspect ? { aspect } : {}),
                    ...(ImagePicker.UIImagePickerPreferredAssetRepresentationMode
                        ? {
                            preferredAssetRepresentationMode:
                                ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
                        }
                        : {}),
                    ...(ImagePicker.UIImagePickerPresentationStyle
                        ? {
                            presentationStyle:
                                ImagePicker.UIImagePickerPresentationStyle.CURRENT_CONTEXT,
                        }
                        : {}),
                });

            // Người dùng hủy chọn ảnh.
            if (result.canceled || !result.assets?.length) {
                return null;
            }

            const selectedAsset = result.assets[0];

            if (!selectedAsset?.uri) {
                return null;
            }

            setImageUri(selectedAsset.uri);

            // Callback cho màn hình sử dụng nếu cần.
            onImagePicked?.(selectedAsset, result);

            return selectedAsset.uri;

        } catch (error) {
            console.error(
                '[useAppImagePicker] Pick image error:',
                error
            );

            Alert.alert(
                'Lỗi',
                'Không thể mở thư viện ảnh. Vui lòng thử lại.'
            );

            return null;

        } finally {
            setIsPicking(false);
        }
    }, [
        isPicking,
        mediaTypes,
        allowsEditing,
        quality,
        selectionLimit,
        aspect,
        onImagePicked,
    ]);

    // ==========================================
    // CLEAR SELECTED IMAGE
    // ==========================================

    const clearImage = useCallback(() => {
        setImageUri(null);
    }, []);

    // ==========================================
    // RETURN
    // ==========================================

    return {
        imageUri,
        setImageUri,
        pickImage,
        clearImage,
        isPicking,
        permissionStatus,
    };
}
