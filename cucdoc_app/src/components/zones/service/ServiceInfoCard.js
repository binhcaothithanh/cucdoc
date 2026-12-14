import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import AppImage from '../../common/AppImage';
import { styles } from './style';
const formatMoney = (value) => {
    if (value == null || value === '') return '';
    return `${Number(value).toLocaleString('vi-VN')} đ`;
};

export default function ServiceInfoCard({
    service_information,
    showDescription = true,
    showCreatedAt = false,
    priceLabel,
    onPress,
    style,
}) {
    if (!service_information) return null;

    const title =
        service_information.title ||
        service_information.service_title ||
        service_information.name ||
        'Dịch vụ';

    const rawPrice =
        service_information.price ?? service_information.total_price;

    const description =
        service_information.description ||
        service_information.service_description ||
        '';

    const imagePath =
        service_information.image ||
        service_information.service_image ||
        service_information.image_path ||
        service_information.thumbnail ||
        '';

    const createdAt = service_information.created_at || '';

    const content = (
        <View style={[styles.card, style]}>
            {!!imagePath && (
                <AppImage
                    imagePath={imagePath}
                    type="service"
                    style={styles.image}
                    contentFit="cover"
                />
            )}

            <View style={styles.body}>
                <Text style={styles.title} numberOfLines={2}>
                    {title}
                </Text>

                {showDescription && !!description && (
                    <Text style={styles.description} numberOfLines={3}>
                        {description}
                    </Text>
                )}
                {showCreatedAt && !!createdAt && (
                    <Text style={styles.createdAt}>
                        Ngày tạo: {createdAt}
                    </Text>
                )}

                {rawPrice != null && rawPrice !== '' && (
                    <Text style={styles.price}>
                        {priceLabel ? `${priceLabel}: ` : ''}
                        {formatMoney(rawPrice)}
                    </Text>
                )}

            </View>
        </View>
    );

    if (onPress) {
        return (
            <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
                {content}
            </TouchableOpacity>
        );
    }

    return content;
}

