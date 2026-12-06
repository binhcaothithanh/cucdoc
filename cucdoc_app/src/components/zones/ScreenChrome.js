import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, X } from 'lucide-react-native';
import { Styles, COLORS } from '../../screens/Profile/components/Style';

export function ScreenTopBar({ mode = 'navigate', onBack, onClose }) {
    const insets = useSafeAreaInsets();
    const topPadding = Math.max(insets.top, 12) + 8;
// tettttt
    if (mode === 'popup') {
        return (
            <View style={[Styles.chromeTopBarPopup, { paddingTop: topPadding }]}>
                <TouchableOpacity
                    onPress={onClose}
                    style={Styles.chromeIconButton}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                    <X size={26} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={[Styles.chromeTopBarNavigate, { paddingTop: topPadding }]}>
            <TouchableOpacity
                onPress={onBack}
                style={Styles.chromeIconButton}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
                <ChevronLeft size={26} color={COLORS.primary} />
            </TouchableOpacity>
        </View>
    );
}

export function ScreenBottomTag({ title, icon: Icon }) {
    const insets = useSafeAreaInsets();
    const bottomPadding = Math.max(insets.bottom, 10);

    return (
        <View style={[Styles.chromeBottomFooter, { paddingBottom: bottomPadding }]}>
            {Icon ? <Icon size={16} color={COLORS.primary} /> : null}
            <Text style={Styles.chromeBottomTitle}>{title}</Text>
        </View>
    );
}