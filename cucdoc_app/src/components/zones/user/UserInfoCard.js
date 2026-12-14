import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import AppImage from '../../common/AppImage';
import { styles } from './style';
export default function UserInfoCard({
    user_information,
    onPress,
    style,
}) {
    if (!user_information) return null;
    console.log('UserInfoCard user_information:', user_information);
    const name =
        user_information.full_name ||
        user_information.name ||
        user_information.customer_name ||
        user_information.provider_name ||
        user_information.username ||
        'Người dùng';

    const avatarPath =
        user_information.avatar ||
        user_information.avatar_url ||
        user_information.user_avatar ||
        user_information.image ||
        '';

    const initial = name.trim().charAt(0).toUpperCase() || 'U';

    const content = (
        <View style={[styles.card, style]}>
            {avatarPath ? (
                <AppImage
                    imagePath={avatarPath}
                    type="avatar"
                    style={styles.avatar}
                    contentFit="cover"
                />
            ) : (
                <View style={styles.avatarFallback}>
                    <Text style={styles.avatarFallbackText}>{initial}</Text>
                </View>
            )}

            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={1}>
                    {name}
                </Text>
            </View>

            {onPress && <ChevronRight size={18} color="#9CA3AF" />}
        </View>
    );

    if (onPress) {
        return (
            <TouchableOpacity onPress={onPress} activeOpacity={0.75}>
                {content}
            </TouchableOpacity>
        );
    }

    return content;
}
