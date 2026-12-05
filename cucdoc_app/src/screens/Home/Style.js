
import { StyleSheet } from 'react-native';

export const COLORS = {
    primary: '#E63946',
    primaryDark: '#C92D3A',
    background: '#F0F4F8',
    surface: '#FFFFFF',
    text: '#333333',
    secondaryText: '#555555',
    success: '#2ECC71',
    border: '#E8EDF3',
    white: '#FFFFFF',
    shadow: '#000000',
};

export const styles = StyleSheet.create({
    // =========================
    // SCREEN & SCROLL
    // =========================
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    scrollContent: {
        padding: 16,
        paddingBottom: 30,
        // flex: 1,
        // justifyContent: 'flex-start',
    },

    // =========================
    // HEADER & PROFILE
    // =========================
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },

    headerInfo: {
        flex: 1,
        paddingRight: 10,
    },

    brandTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.primary,
    },

    welcomeBubble: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 12,
        marginTop: 4,
        alignSelf: 'flex-start',
    },

    welcomeText: {
        color: COLORS.white,
        fontSize: 12,
    },

    welcomeAmount: {
        fontWeight: 'bold',
        color: COLORS.white,
    },

    statsText: {
        fontSize: 11,
        color: COLORS.secondaryText,
        marginTop: 6,
        lineHeight: 16,
    },

    avatarContainer: {
        position: 'relative',
    },

    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.border,
    },

    onlineDot: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.success,
        borderWidth: 2,
        borderColor: COLORS.white,
    },

    // =========================
    // REVENUE CARD
    // =========================
    revenueCard: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: COLORS.primary,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 3,
    },

    revenueColumn: {
        flex: 1,
        alignItems: 'flex-start',
        paddingHorizontal: 4,
    },

    revenueLabel: {
        color: COLORS.white,
        fontSize: 12,
        opacity: 0.9,
    },

    revenueValue: {
        color: COLORS.white,
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 4,
    },

    revenueValueYesterday: {
        color: COLORS.white,
        fontSize: 22,
        fontWeight: '600',
        marginTop: 4,
    },

    revenueDivider: {
        width: 1,
        height: 48,
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginHorizontal: 12,
    },

    // =========================
    // MAIN MENU GRID
    // =========================
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignContent: 'flex-start',
        alignItems: 'flex-start',
    },

    menuItem: {
        backgroundColor: COLORS.surface,
        width: '31%',
        aspectRatio: 1.5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        position: 'relative',
        shadowColor: COLORS.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.45,
        shadowRadius: 4,
        elevation: 2,
    },

    menuText: {
        fontSize: 12,
        color: COLORS.text,
        marginTop: 8,
        fontWeight: '500',
    },

    discoverText: {
        fontSize: 12,
        color: COLORS.primary,
        fontWeight: 'bold',
        marginTop: 8,
    },

    // =========================
    // NOTIFICATION BADGE
    // =========================
    badge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: COLORS.primary,
        minWidth: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
    },

    badgeText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: 'bold',
    },

    // =========================
    // NEWS SECTION
    // =========================
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 5,
    },

    newsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    newsCard: {
        backgroundColor: COLORS.primary,
        width: '100%',
        padding: 16,
        borderRadius: 16,
        minHeight: 90,
        justifyContent: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
    },

    newsText: {
        color: COLORS.white,
        fontSize: 13,
        lineHeight: 18,
    },

    newsAmount: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
});
