

// import { useCallback, useRef, useState } from 'react';
// import { Alert } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';

// export default function useAppImagePicker({
//     initialImage = null,
//     allowsEditing = false,
//     quality = 0.85,
//     aspect = null,
//     selectionLimit = 1,
//     mediaTypes = ['images'],
//     onImagePicked,
// } = {}) {
//     const [imageUri, setImageUri] = useState(initialImage);
//     const [permissionStatus, setPermissionStatus] = useState(null);
//     const [isPicking, setIsPicking] = useState(false);
//     const pickingRef = useRef(false);

//     const pickImage = useCallback(async () => {
//         if (pickingRef.current) {
//             return null;
//         }

//         pickingRef.current = true;
//         setIsPicking(true);

//         try {
//             let permission = await ImagePicker.getMediaLibraryPermissionsAsync();

//             if (!permission.granted) {
//                 permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//             }

//             setPermissionStatus(permission.status);

//             if (!permission.granted) {
//                 Alert.alert(
//                     'Quyền truy cập ảnh',
//                     'Ứng dụng cần quyền truy cập thư viện ảnh để bạn chọn hình ảnh.',
//                     [{ text: 'Đã hiểu' }]
//                 );
//                 return null;
//             }

//             const result = await ImagePicker.launchImageLibraryAsync({
//                 mediaTypes,
//                 allowsEditing,
//                 quality,
//                 selectionLimit,
//                 ...(aspect ? { aspect } : {}),
//                 ...(ImagePicker.UIImagePickerPreferredAssetRepresentationMode
//                     ? {
//                         preferredAssetRepresentationMode:
//                             ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Automatic,
//                     }
//                     : {}),
//             });

//             if (result.canceled || !result.assets?.length) {
//                 return null;
//             }

//             const selectedAsset = result.assets[0];
//             if (!selectedAsset?.uri) {
//                 return null;
//             }

//             setImageUri(selectedAsset.uri);
//             onImagePicked?.(selectedAsset, result);

//             return selectedAsset.uri;
//         } catch (error) {
//             console.warn('[useAppImagePicker] Pick image error:', error);
//             Alert.alert('Lỗi', 'Không thể mở thư viện ảnh. Vui lòng thử lại.');
//             return null;
//         } finally {
//             pickingRef.current = false;
//             setIsPicking(false);
//         }
//     }, [mediaTypes, allowsEditing, quality, selectionLimit, aspect, onImagePicked]);

//     const clearImage = useCallback(() => {
//         setImageUri(null);
//     }, []);

//     return {
//         imageUri,
//         setImageUri,
//         pickImage,
//         clearImage,
//         isPicking,
//         permissionStatus,
//     };
// }

import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

function isHeicAsset(asset) {
    const mime = (asset?.mimeType || '').toLowerCase();
    const uri = (asset?.uri || '').toLowerCase();
    const name = (asset?.fileName || '').toLowerCase();

    return (
        mime.includes('heic') ||
        mime.includes('heif') ||
        uri.endsWith('.heic') ||
        uri.endsWith('.heif') ||
        name.endsWith('.heic') ||
        name.endsWith('.heif')
    );
}

function toJpgFileName(fileName) {
    if (!fileName) return `image_${Date.now()}.jpg`;
    return fileName.replace(/\.(heic|heif|png|webp|jpeg|jpg)$/i, '.jpg');
}

export default function useAppImagePicker({
    initialImage = null,
    allowsEditing = false,
    quality = 0.85,
    aspect = null,
    selectionLimit = 1,
    mediaTypes = ['images'],
    convertHeicToJpeg = true,
    onImagePicked,
} = {}) {
    const [imageUri, setImageUri] = useState(initialImage);
    const [permissionStatus, setPermissionStatus] = useState(null);
    const [isPicking, setIsPicking] = useState(false);
    const pickingRef = useRef(false);

    const pickImage = useCallback(async () => {
        if (pickingRef.current) {
            return null;
        }

        pickingRef.current = true;
        setIsPicking(true);

        try {
            let permission = await ImagePicker.getMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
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

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes,
                allowsEditing,
                quality,
                selectionLimit,
                ...(aspect ? { aspect } : {}),
                ...(ImagePicker.UIImagePickerPreferredAssetRepresentationMode
                    ? {
                        preferredAssetRepresentationMode:
                            ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Automatic,
                    }
                    : {}),
            });

            if (result.canceled || !result.assets?.length) {
                return null;
            }

            const selectedAsset = result.assets[0];
            if (!selectedAsset?.uri) {
                return null;
            }

            let finalAsset = selectedAsset;

            if (convertHeicToJpeg && isHeicAsset(selectedAsset)) {
                const manipulated = await ImageManipulator.manipulateAsync(
                    selectedAsset.uri,
                    [],
                    {
                        compress: Math.min(Math.max(quality, 0.1), 1),
                        format: ImageManipulator.SaveFormat.JPEG,
                    }
                );

                finalAsset = {
                    ...selectedAsset,
                    uri: manipulated.uri,
                    width: manipulated.width ?? selectedAsset.width,
                    height: manipulated.height ?? selectedAsset.height,
                    mimeType: 'image/jpeg',
                    fileName: toJpgFileName(selectedAsset.fileName),
                };
            }

            setImageUri(finalAsset.uri);
            onImagePicked?.(finalAsset, result);

            return finalAsset.uri;
        } catch (error) {
            console.warn('[useAppImagePicker] Pick image error:', error);
            Alert.alert('Lỗi', 'Không thể mở hoặc xử lý ảnh. Vui lòng thử lại.');
            return null;
        } finally {
            pickingRef.current = false;
            setIsPicking(false);
        }
    }, [
        mediaTypes,
        allowsEditing,
        quality,
        selectionLimit,
        aspect,
        convertHeicToJpeg,
        onImagePicked,
    ]);

    const clearImage = useCallback(() => {
        setImageUri(null);
    }, []);

    return {
        imageUri,
        setImageUri,
        pickImage,
        clearImage,
        isPicking,
        permissionStatus,
    };
}