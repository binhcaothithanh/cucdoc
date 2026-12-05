import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Styles, COLORS } from './style';

export default function AppButton({
    title,
    onPress,
    disabled = false,
    loading = false,
    variant = 'primary', // 'primary' | 'danger' | 'outline'
    style,
    textStyle,
}) {
    const buttonVariantStyle =
        variant === 'danger'
            ? Styles.appBtnDanger
            : variant === 'outline'
            ? Styles.appBtnOutline
            : Styles.appBtnPrimary;

    const textVariantStyle =
        variant === 'danger'
            ? Styles.appBtnTextDanger
            : variant === 'outline'
            ? Styles.appBtnTextOutline
            : Styles.appBtnTextPrimary;

    const spinnerColor =
        variant === 'outline' || variant === 'danger' ? COLORS.primary : COLORS.white;

    return (
        <TouchableOpacity
            style={[Styles.appBtnBase, buttonVariantStyle, style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={spinnerColor} />
            ) : (
                <Text style={[Styles.appBtnTextBase, textVariantStyle, textStyle]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}