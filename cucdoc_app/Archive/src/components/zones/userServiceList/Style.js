
import { StyleSheet } from 'react-native';

const COLORS = {
    background: '#F0F4F8',
    white: '#FFFFFF',
    primary: '#E63946',
    text: '#1F2937',
    secondaryText: '#6B7280',
    border: '#E5E7EB',
};

export const styles = StyleSheet.create({
    // UserServiceList - Tab
    tabContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: COLORS.background,
    },

    tabScrollView: {
        flex: 1,
    },

    // tabScrollContent: {
    //     paddingHorizontal: 14,
    //     paddingTop: 12,
    //     paddingBottom: 32,
    //     flexGrow: 1,
    // },

    // UserServiceList - Screen độc lập
    screenContainer: {
// alignItems: 'flex-start',
        borderWidth: 1,
        // borderColor: 'green',

        flex: 1,
        backgroundColor: COLORS.background,
    },

    screenListContent: {
        paddingHorizontal: 14,
        // paddingTop: 12,
        paddingBottom: 32,
        flexGrow: 1,
    },

    // Nút thêm dịch vụ
    actionWrapper: {
        // marginBottom: 14,
        paddingHorizontal: 14,
        // paddingTop: 12,
        // paddingBottom: 8,
        // backgroundColor: COLORS.background,
    },

    // Trạng thái tải dữ liệu
    loadingContainer: {
        flex: 1,
        minHeight: 160,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: COLORS.background,
    },

    // Danh sách trống
    emptyText: {
        marginTop: 28,
        paddingHorizontal: 16,
        textAlign: 'center',
        color: COLORS.secondaryText,
        fontSize: 14,
        lineHeight: 21,
    },

    // ItemService - Thẻ dịch vụ
    serviceCard: {
        marginBottom: 16,
        paddingBottom:10,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,

        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.07,
        shadowRadius: 7,
        elevation: 3,
    },

    serviceImage: {
        width: '100%',
        height: 180,
        borderRadius: 8,
        marginBottom: 8,
        backgroundColor: '#eee',
    },

    serviceBody: {
        padding: 15,
    },

    serviceTitle: {
        marginBottom: 8,
        color: COLORS.text,
        fontSize: 17,
        fontWeight: '700',
        lineHeight: 23,
    },

    servicePrice: {
        marginBottom: 8,
        color: COLORS.primary,
        fontSize: 16,
        fontWeight: '700',
    },

    serviceDesc: {
        marginBottom: 14,
        color: COLORS.secondaryText,
        fontSize: 14,
        lineHeight: 21,
    },

    serviceEditButton: {
        minHeight: 44,
        paddingHorizontal: 16,
        paddingVertical: 11,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: COLORS.primary,
    },

    serviceEditButtonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '700',
    },
});

export { COLORS };
