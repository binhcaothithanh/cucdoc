import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Star, ChevronRight } from 'lucide-react-native';
import AppImage from '../../common/AppImage';
import { styles } from './style';
const COLORS = {
    surface: '#FFFFFF',
    text: '#111827',
    textMuted: '#6B7280',
    border: '#E5E7EB',
    primary: '#007AFF',
    primarySoft: '#E6F0FF',
    starYellow: '#FBBF24',
};

export default function UserAccountZone({
    user_information,
    showRating = true,
    showChevron = false,
    bordered = true,
    size = 'medium', // 'small' (cho Wall/Post/Rating) | 'medium' (cho Card độc lập)
    subtitle,        // Text phụ tùy chọn (VD: thời gian đăng bài, vai trò...)
    onPress,         // Nếu không truyền, tự động navigate sang PublicProfile
    style,
}) {
    const navigation = useNavigation();

    if (!user_information) return null;

    const userId =
        user_information.id ||
        user_information.user_id ||
        user_information.customer_id ||
        user_information.provider_id;

    const name =
        user_information.full_name ||
        user_information.name ||
        user_information.customer_name ||
        user_information.provider_name ||
        user_information.reviewerName ||
        user_information.username ||
        'Người dùng';

    const avatarPath =
        user_information.avatar ||
        user_information.avatar_url ||
        user_information.user_avatar ||
        user_information.image ||
        '';

    const ratingValue =
        user_information.rating ??
        user_information.rate ??
        user_information.average_rating ??
        null;

    const ratingCount =
        user_information.rating_count ??
        user_information.review_count ??
        null;

    const isSmall = size === 'small';
    const avatarSize = isSmall ? 38 : 48;
    const initial = name.trim().charAt(0).toUpperCase() || 'U';

    const handlePress = () => {
        if (onPress) {
            onPress(user_information);
            return;
        }
        if (userId) {
            navigation.navigate('PublicProfile', {
                userId,
                userInfo: {
                    id: userId,
                    full_name: name,
                    avatar: avatarPath,
                    rating: ratingValue,
                },
            });
        }
    };

    const renderStars = (score) => {
        const rounded = Math.round(Number(score) || 0);
        return (
            <View style={styles.ratingRow}>
                {[1, 2, 3, 4, 5].map((index) => (
                    <Star
                        key={index}
                        size={isSmall ? 12 : 14}
                        color={COLORS.starYellow}
                        fill={index <= rounded ? COLORS.starYellow : 'transparent'}
                    />
                ))}
                <Text style={[styles.ratingText, isSmall && styles.ratingTextSmall]}>
                    {Number(score).toFixed(1)}
                    {ratingCount != null ? ` (${ratingCount})` : ''}
                </Text>
            </View>
        );
    };

    const content = (
        <View
            style={[
                styles.container,
                bordered && styles.borderedCard,
                isSmall && styles.containerSmall,
                style,
            ]}
        >
            {/* Avatar */}
            {avatarPath ? (
                <AppImage
                    imagePath={avatarPath}
                    type="avatar"
                    loaderSize="small"
                    style={[
                        styles.avatar,
                        {
                            width: avatarSize,
                            height: avatarSize,
                            borderRadius: avatarSize / 2,
                        },
                    ]}
                    contentFit="cover"
                />
            ) : (
                <View
                    style={[
                        styles.avatarFallback,
                        {
                            width: avatarSize,
                            height: avatarSize,
                            borderRadius: avatarSize / 2,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.avatarFallbackText,
                            isSmall && styles.avatarFallbackTextSmall,
                        ]}
                    >
                        {initial}
                    </Text>
                </View>
            )}

            {/* Tên + Rate / Subtitle */}
            <View style={styles.infoColumn}>
                <Text
                    style={[styles.name, isSmall && styles.nameSmall]}
                    numberOfLines={1}
                >
                    {name}
                </Text>

                {showRating && ratingValue != null && renderStars(ratingValue)}

                {!!subtitle && (
                    <Text style={styles.subtitle} numberOfLines={1}>
                        {subtitle}
                    </Text>
                )}
            </View>

            {showChevron && <ChevronRight size={18} color={COLORS.textMuted} />}
        </View>
    );

    if (onPress || userId) {
        return (
            <TouchableOpacity onPress={handlePress} activeOpacity={0.75}>
                {content}
            </TouchableOpacity>
        );
    }

    return content;
}

