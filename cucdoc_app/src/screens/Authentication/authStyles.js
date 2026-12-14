import { StyleSheet } from 'react-native';
export const COLORS = {
    primary: '#007AFF',
    primarySoft: '#E6F0FF',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#64748B',
    border: '#CBD5E1',
};
export const authStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        backgroundColor: '#f9f9f9',
    },
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    keyboardAvoiding: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 28,
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
        color: COLORS.text,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 24,
    },
    switchLink: {
        marginTop: 20,
        paddingVertical: 6,
        alignItems: 'center',
    },
    switchText: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    linkBold: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    roleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 10,
    },
    roleBtn: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    roleActive: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primarySoft,
    },
    roleText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
        fontSize: 13,
    },
    roleTextActive: {
        color: COLORS.primary,
    },

});