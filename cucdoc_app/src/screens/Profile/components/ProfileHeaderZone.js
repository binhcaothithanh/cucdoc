import React from 'react';
import { View, Text, TouchableOpacity, Switch, ActivityIndicator } from 'react-native';
import { Camera } from 'lucide-react-native';
import AppImage from '../../../components/common/AppImage';
import { Styles, COLORS } from './Style';

const money = (value) => `${Number(value || 0).toLocaleString('vi-VN')} VNĐ`;

export default function ProfileHeaderZone({
    user,
    isProvider,
    onToggleStatus,
    onPickAvatar,
    isAvatarBusy,
}) {
    const current = user || {};
    const status = current.status || 'available';
    const isBanned = status === 'banned';
    const isAvailable = status === 'available';

    return (
        <View style={Styles.profileHeroSection}>
            <View style={Styles.avatarWrapper}>
                <AppImage
                    imagePath={current.avatar_url}
                    type="avatar"
                    style={Styles.profileAvatarImage}
                    contentFit="cover"
                />
                <TouchableOpacity
                    style={Styles.avatarChangeBadge}
                    onPress={onPickAvatar}
                    disabled={isAvatarBusy}
                >
                    {isAvatarBusy ? (
                        <ActivityIndicator size="small" color={COLORS.white} />
                    ) : (
                        <Camera size={15} color={COLORS.white} />
                    )}
                </TouchableOpacity>
            </View>

            <Text style={Styles.profileNameText}>{current.full_name || 'Người dùng'}</Text>
            <Text style={Styles.profileSubText}>
                {current.phone || ''} • {isProvider ? 'Provider' : 'Khách hàng'} • #
                {current.user_id || current.id || ''}
            </Text>

            {current.debt_balance != null && isProvider && (
                <Text style={Styles.profileBalanceText}>
                    {money(current.debt_balance)}
                </Text>
            )}

            {isProvider && (
                <View style={Styles.statusSwitchRow}>
                    <Text style={Styles.statusSwitchLabel}>
                        {isBanned ? 'Tài khoản bị khóa' : 'Working (can get order)'}
                    </Text>
                    <Switch
                        value={isAvailable}
                        disabled={isBanned}
                        onValueChange={(checked) =>
                            onToggleStatus(checked ? 'available' : 'busy')
                        }
                        trackColor={{ false: COLORS.border, true: COLORS.primary }}
                        thumbColor={COLORS.white}
                    />
                </View>
            )}



            {!!current.address && (
                <Text style={Styles.profileSubText}>{current.address}</Text>
            )}
        </View>
    );
}