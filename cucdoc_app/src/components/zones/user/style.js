
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    avatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#F3F4F6',
    },
    avatarFallback: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#E6F0FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarFallbackText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#007AFF',
    },
    info: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },

    // for user account zone
     container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    borderedCard: {
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    containerSmall: {
        paddingVertical: 4,
    },
    avatar: {
        backgroundColor: '#F3F4F6',
    },
    avatarFallback: {
        backgroundColor: COLORS.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarFallbackText: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
    },
    avatarFallbackTextSmall: {
        fontSize: 15,
    },
    infoColumn: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    nameSmall: {
        fontSize: 14,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginTop: 3,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textMuted,
        marginLeft: 4,
    },
    ratingTextSmall: {
        fontSize: 11,
    },
    subtitle: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginTop: 2,
    },
});