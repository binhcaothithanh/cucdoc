// import React, { useState } from 'react';
// import { View } from 'react-native';
// import { Image } from 'expo-image';
// import { styles } from './AppImageStyle';

// export const DEFAULT_SERVICE_IMAGE =
//     'https://vin.cucdoc.com/assets/images/service/service_noimage.png';

// export default function AppImage({
//     imagePath,
//     type = 'service',
//     fallbackUrl = DEFAULT_SERVICE_IMAGE,
//     style,
//     imageStyle,
//     contentFit = 'cover',
//     ...imageProps
// }) {
//     const resolveSource = () => {
//         if (!imagePath || typeof imagePath !== 'string' || !imagePath.trim()) {
//             return fallbackUrl;
//         }

//         const path = imagePath.trim();

//         if (/^(https?:\/\/|file:\/\/|content:\/\/|data:)/i.test(path)) {
//             return path;
//         }

//         const baseUrl =
//             type === 'post'
//                 ? process.env.EXPO_PUBLIC_IMAGE_POST_URL || 'https://vin.cucdoc.com/assets/images/post/'
//                 : process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL || 'https://vin.cucdoc.com/assets/images/service/';

//         const cleanBase = baseUrl.replace(/\/+$/, '');
//         const cleanPath = path.replace(/^\/+/, '');

//         return `${cleanBase}/${cleanPath}`;
//     };

//     const initialUri = resolveSource();
//     const [imageUri, setImageUri] = useState(initialUri);

//     return (
//         <View style={[styles.container, style]}>
//             <Image
//                 cachePolicy="memory-disk"
//                 source={{ uri: imageUri }}
//                 style={[styles.image, imageStyle]}
//                 contentFit={contentFit}
//                 transition={200}
//                 onError={() => {
//                     if (imageUri !== fallbackUrl) {
//                         setImageUri(fallbackUrl);
//                     }
//                 }}
//                 {...imageProps}
//             />
//         </View>
//     );
// }



import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    View,
} from 'react-native';
import { Image } from 'expo-image';

import { styles } from './AppImageStyle';

// ==========================================
// DEFAULT IMAGES
// ==========================================

export const DEFAULT_SERVICE_IMAGE =
    'https://vin.cucdoc.com/assets/images/service/service_noimage.png';

export const DEFAULT_POST_IMAGE =
    'https://vin.cucdoc.com/assets/images/service/service_noimage.png';

// ==========================================
// HELPERS
// ==========================================

const isAbsoluteUrl = (value) =>
    /^https?:\/\//i.test(value);

const isLocalUri = (value) =>
    /^(file:|content:|data:|asset:)/i.test(value);

const getImageConfig = (type) => {
    if (type === 'post') {
        return {
            baseUrl:
                process.env.EXPO_PUBLIC_IMAGE_POST_URL ||
                'https://vin.cucdoc.com/assets/images/post/',
            directory: 'assets/images/post/',
            fallback: DEFAULT_POST_IMAGE,
        };
    }

    return {
        baseUrl:
            process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL ||
            'https://vin.cucdoc.com/assets/images/service/',
        directory: 'assets/images/service/',
        fallback: DEFAULT_SERVICE_IMAGE,
    };
};

// ==========================================
// RESOLVE IMAGE URL
// ==========================================

export const resolveImageUrl = (
    imagePath,
    type = 'service'
) => {
    const config = getImageConfig(type);

    if (
        typeof imagePath !== 'string' ||
        !imagePath.trim()
    ) {
        return config.fallback;
    }

    const path = imagePath.trim();

    // URL hoặc URI có sẵn: giữ nguyên.
    if (isAbsoluteUrl(path) || isLocalUri(path)) {
        return path;
    }

    const cleanPath = path.replace(/^\/+/, '');

    // Đường dẫn đã chứa thư mục ảnh.
    if (cleanPath.startsWith(config.directory)) {
        const origin = config.baseUrl.match(
            /^(https?:\/\/[^/]+)/i
        )?.[1];

        return origin
            ? `${origin}/${cleanPath}`
            : config.fallback;
    }

    // Chỉ có tên file: ghép với thư mục tương ứng.
    return `${config.baseUrl.replace(/\/+$/, '')}/${cleanPath}`;
};

// ==========================================
// APP IMAGE COMPONENT
// ==========================================

export default function AppImage({
    imagePath,
    type = 'service',

    style,
    imageStyle,

    fallbackUrl,

    contentFit = 'cover',
    transition = 200,

    showLoader = true,
    loaderColor = '#007AFF',
    loaderSize = 'large',

    onLoad,
    onError,

    ...imageProps
}) {
    const config = getImageConfig(type);

    const finalFallback =
        fallbackUrl || config.fallback;

    const resolvedUrl = useMemo(
        () => resolveImageUrl(imagePath, type),
        [imagePath, type]
    );

    const [imageUri, setImageUri] = useState(resolvedUrl);
    const [isLoading, setIsLoading] = useState(true);
    const [fallbackAttempted, setFallbackAttempted] =
        useState(false);

    // Reset khi ảnh hoặc loại ảnh thay đổi.
    useEffect(() => {
        setImageUri(resolvedUrl);
        setIsLoading(true);
        setFallbackAttempted(false);
    }, [resolvedUrl]);

    // Timeout bảo vệ nếu request không trả event.
    useEffect(() => {
        if (!isLoading || !imageUri) {
            return;
        }

        const timeout = setTimeout(() => {
            console.warn(
                '[AppImage] Loading timeout:',
                imageUri
            );

            setIsLoading(false);
        }, 15000);

        return () => clearTimeout(timeout);
    }, [imageUri, isLoading]);

    // Tải ảnh thành công.
    const handleLoad = (event) => {
        setIsLoading(false);
        onLoad?.(event);
    };

    // Ảnh thực sự được hiển thị.
    const handleDisplay = (event) => {
        setIsLoading(false);
        imageProps.onDisplay?.(event);
    };

    // Xử lý lỗi và chuyển ảnh mặc định.
    const handleError = (event) => {
        console.warn(
            '[AppImage] Image loading failed:',
            imageUri,
            event?.error ?? event
        );

        if (
            imageUri !== finalFallback &&
            !fallbackAttempted &&
            finalFallback
        ) {
            setFallbackAttempted(true);
            setImageUri(finalFallback);
            setIsLoading(true);
            return;
        }

        // Ảnh mặc định cũng lỗi: dừng hoàn toàn.
        setImageUri(null);
        setIsLoading(false);

        onError?.(event);
    };

    const {
        onDisplay: _ignoredOnDisplay,
        ...restImageProps
    } = imageProps;

    return (
        <View style={[styles.container, style]}>

            {imageUri ? (
                <Image
                    {...restImageProps}
                    key={imageUri}
                    source={{ uri: imageUri }}
                    style={[
                        StyleSheet.absoluteFillObject,
                        styles.image,
                        imageStyle,
                    ]}
                    contentFit={contentFit}
                    transition={transition}
                    onLoad={handleLoad}
                    onDisplay={handleDisplay}
                    onError={handleError}
                />
            ) : null}

            {showLoader && isLoading && imageUri ? (
                <View
                    pointerEvents="none"
                    style={styles.loadingOverlay}
                >
                    <ActivityIndicator
                        size={loaderSize}
                        color={loaderColor}
                    />
                </View>
            ) : null}

        </View>
    );
}
