import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { styles } from './AppImageStyle';

const API_ROOT =
    process.env.EXPO_PUBLIC_API_URL ||
    process.env.EXPO_PUBLIC_HOST ||
    'https://vin.cucdoc.com/';
const IMAGE_HOST = API_ROOT
    .replace(/\/index\.php\/?$/i, '')
    .replace(/\/+$/, '');

export const DEFAULT_SERVICE_IMAGE =
    `${IMAGE_HOST}/assets/images/service/service_noimage.png`;
export const DEFAULT_POST_IMAGE = DEFAULT_SERVICE_IMAGE;

const isAbsoluteUrl = (value) => /^https?:\/\//i.test(value);
const isLocalUri = (value) => /^(file:|content:|data:|asset:)/i.test(value);

const getImageConfig = (type) => {
    if (type === 'post' || type === 'news') {
        return {
            baseUrl:
                process.env.EXPO_PUBLIC_IMAGE_NEWS_URL ||
                process.env.EXPO_PUBLIC_IMAGE_POST_URL ||
                `${IMAGE_HOST}/assets/images/news/`,
            fallback: DEFAULT_POST_IMAGE,
        };
    }

    if (type === 'booking_payment') {
        return {
            baseUrl:
                process.env.EXPO_PUBLIC_IMAGE_BOOKING_PAYMENT_URL ||
                `${IMAGE_HOST}/assets/images/booking_payments/`,
            fallback: DEFAULT_POST_IMAGE,
        };
    }
    if (type === 'avatar') {
        return {
            baseUrl:
                process.env.EXPO_PUBLIC_IMAGE_AVATAR_URL ||
                `${IMAGE_HOST}/assets/images/avatars/`,
            fallback: DEFAULT_SERVICE_IMAGE,
        };
    }
    return {
        baseUrl:
            process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL ||
            `${IMAGE_HOST}/assets/images/service/`,
        fallback: DEFAULT_SERVICE_IMAGE,
    };
};

export const resolveImageUrl = (imagePath, type = 'service') => {
    const config = getImageConfig(type);

    if (typeof imagePath !== 'string' || !imagePath.trim()) {
        return config.fallback;
    }

    const path = imagePath.trim();

    if (isAbsoluteUrl(path) || isLocalUri(path)) {
        return path;
    }

    return `${config.baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
};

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
    const finalFallback = fallbackUrl || config.fallback;
    const resolvedUrl = useMemo(
        () => resolveImageUrl(imagePath, type),
        [imagePath, type]
    );

    const [imageUri, setImageUri] = useState(resolvedUrl);
    const [isLoading, setIsLoading] = useState(Boolean(resolvedUrl));
    const [fallbackAttempted, setFallbackAttempted] = useState(false);

    useEffect(() => {
        setImageUri(resolvedUrl);
        setIsLoading(Boolean(resolvedUrl));
        setFallbackAttempted(false);
    }, [resolvedUrl]);

    const handleError = (event) => {
        if (imageUri !== finalFallback && !fallbackAttempted && finalFallback) {
            setFallbackAttempted(true);
            setImageUri(finalFallback);
            setIsLoading(true);
            return;
        }

        setImageUri(null);
        setIsLoading(false);
        onError?.(event);
    };

    const {
        onDisplay: _ignoredOnDisplay,
        ...restImageProps
    } = imageProps;

    console.log('imageUri in AppImage:', imageUri);
    return (
        <View style={[styles.container, style]}>
            {imageUri ? (
                <Image
                    {...restImageProps}
                    key={imageUri}
                    source={{ uri: imageUri }}
                    style={[StyleSheet.absoluteFillObject, styles.image, imageStyle]}
                    contentFit={contentFit}
                    transition={transition}
                    onLoad={(event) => {
                        setIsLoading(false);
                        onLoad?.(event);
                    }}
                    onDisplay={() => setIsLoading(false)}
                    onError={handleError}
                />
            ) : null}

            {showLoader && isLoading && imageUri ? (
                <View pointerEvents="none" style={styles.loadingOverlay}>
                    <ActivityIndicator size={loaderSize} color={loaderColor} />
                </View>
            ) : null}
        </View>
    );
}
