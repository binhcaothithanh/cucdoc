import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft, X } from 'lucide-react-native';
import { styles as Styles, COLORS } from '../../screens/Booking/Style';

export function ScreenTopBar({ mode = 'navigate', onBack, onClose }) {
    if (mode === 'popup') {
        return (
            <View style={Styles.chromeTopBarPopup}>
                <TouchableOpacity
                    onPress={onClose}
                    style={Styles.chromeIconButton}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <X size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={Styles.chromeTopBarNavigate}>
            <TouchableOpacity
                onPress={onBack}
                style={Styles.chromeIconButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <ChevronLeft size={26} color={COLORS.primary} />
            </TouchableOpacity>
        </View>
    );
}

export function ScreenBottomTag({ title, icon: Icon }) {
    return (
        <View style={Styles.chromeBottomFooter}>
            {Icon ? <Icon size={16} color={COLORS.primary} /> : null}
            <Text style={Styles.chromeBottomTitle}>{title}</Text>
        </View>
    );
}