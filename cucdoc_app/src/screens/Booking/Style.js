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
    // Extended tokens used across booking & payment screens
    screenBg: '#F8F9FA',
    infoBg: '#F1F5F9',
    selectedBg: '#EFF6FF',
    uploadBg: '#F8FBFF',
    backdrop: 'rgba(0,0,0,0.45)',
    heading: '#222222',
    muted: '#666666',
    subtle: '#888888',
    inputBorder: '#DDDDDD',
    blue: '#007AFF',
    green: '#28A745',
    danger: '#DC3545',
    warningBg: '#FFF3CD',
    warningText: '#856404',
    dangerBg: '#FDECEA',
    dangerText: '#B42318',
};

export const styles = StyleSheet.create({
    // =========================
    // SCREEN & SCROLL
    // =========================
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    screenContainer: {
        flex: 1,
        backgroundColor: COLORS.screenBg,
    },
    contentContainer: {
        flex: 1,
        padding: 16,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 30,
    },

    // =========================
    // HEADINGS & TEXT
    // =========================
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.blue,
        marginBottom: 15,
    },
    screenTitle: {
        fontSize: 19,
        fontWeight: 'bold',
        color: COLORS.heading,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 8,
    },
    serviceTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: COLORS.heading,
    },
    customerServiceTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.heading,
        flex: 1,
        marginRight: 8,
    },
    priceText: {
        fontSize: 16,
        color: COLORS.primary,
        fontWeight: 'bold',
        marginTop: 6,
    },
    customerPriceText: {
        color: COLORS.primary,
        fontWeight: 'bold',
        marginTop: 5,
    },
    statusText: {
        color: COLORS.blue,
        marginTop: 7,
        fontWeight: 'bold',
    },
    customerStatusText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.blue,
        maxWidth: '48%',
        textAlign: 'right',
    },
    noteText: {
        color: COLORS.secondaryText,
        marginTop: 8,
    },
    customerNoteText: {
        color: COLORS.muted,
        fontStyle: 'italic',
        marginTop: 5,
    },
    customerNameText: {
        fontWeight: '600',
        color: COLORS.heading,
    },
    customerPhoneText: {
        color: COLORS.secondaryText,
        marginTop: 5,
        marginLeft: 5,

    },
    providerText: {
        color: COLORS.secondaryText,
        marginTop: 7,
    },
    emptyListText: {
        textAlign: 'center',
        color: COLORS.subtle,
        marginTop: 40,
    },
    fieldLabel: {
        fontWeight: '600',
        marginBottom: 6,
        color: COLORS.text,
    },

    // =========================
    // CARDS & BANNERS
    // =========================
    card: {
        backgroundColor: COLORS.surface,
        padding: 15,
        // paddingBottom: 0,
        borderRadius: 8,
        // marginBottom: 25,
        marginTop: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    customerCard: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 8,
        marginBottom: 18,
    },
    bookingCard: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    awaitingPaymentBox: {
        backgroundColor: COLORS.warningBg,
        padding: 14,
        borderRadius: 8,
    },
    awaitingPaymentText: {
        color: COLORS.warningText,
        fontWeight: '600',
        textAlign: 'center',
    },
    paymentSubmittedCard: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 8,
    },
    paymentSubmittedTitle: {
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 6,
    },
    paymentSubmittedText: {
        color: COLORS.warningText,
        marginTop: 10,
    },
    disputedBox: {
        backgroundColor: COLORS.dangerBg,
        padding: 14,
        borderRadius: 8,
    },
    disputedText: {
        color: COLORS.dangerText,
        fontWeight: '600',
    },
    paymentDisputedText: {
        color: COLORS.dangerText,
        marginTop: 10,
    },

    // =========================
    // BUTTONS & ACTIONS
    // =========================
    actionRow: {
        flexDirection: 'row',
        gap: 10,
    },
    acceptButton: {
        flex: 1,
        backgroundColor: COLORS.green,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    rejectButton: {
        flex: 1,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.danger,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    rejectButtonText: {
        color: COLORS.danger,
        fontWeight: 'bold',
    },
    callButton: {
        backgroundColor: COLORS.blue,
        padding: 12,
        borderRadius: 7,
        marginTop: 12,
        alignItems: 'center',
    },
    startButton: {
        backgroundColor: COLORS.blue,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    completeButton: {
        backgroundColor: COLORS.green,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    cancelButton: {
        borderWidth: 1,
        borderColor: COLORS.danger,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 12,
    },
    cancelButtonText: {
        color: COLORS.danger,
        fontWeight: 'bold',
    },
    cancelBookingButton: {
        borderWidth: 1,
        borderColor: COLORS.danger,
        padding: 9,
        borderRadius: 7,
        alignItems: 'center',
        marginTop: 10,
    },
    cancelBookingButtonText: {
        color: COLORS.danger,
        fontWeight: '600',
    },
    payButton: {
        backgroundColor: COLORS.green,
        padding: 11,
        borderRadius: 7,
        alignItems: 'center',
        marginTop: 12,
    },
    confirmPaymentButton: {
        backgroundColor: COLORS.green,
        padding: 13,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 14,
    },
    primaryButtonText: {
        color: COLORS.white,
        fontWeight: 'bold',
    },

    // =========================
    // PAYMENT MODAL & INPUTS
    // =========================
    modalOverlay: {
        flex: 1,
        backgroundColor: COLORS.backdrop,
        justifyContent: 'flex-end',
    },
    modalSheet: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
        maxHeight: '90%',
        padding: 18,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.heading,
        marginBottom: 12,
    },
    bankInfoBox: {
        backgroundColor: COLORS.infoBg,
        padding: 12,
        borderRadius: 8,
        marginBottom: 14,
    },
    bankInfoTitle: {
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 6,
    },
    methodRow: {
        flexDirection: 'row',
        marginBottom: 14,
    },
    methodOption: {
        flex: 1,
        padding: 11,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        backgroundColor: COLORS.surface,
        alignItems: 'center',
    },
    methodOptionSpacer: {
        marginRight: 8,
    },
    methodOptionActive: {
        borderColor: COLORS.blue,
        backgroundColor: COLORS.selectedBg,
    },
    methodOptionText: {
        color: COLORS.text,
        fontWeight: '600',
    },
    methodOptionTextActive: {
        color: COLORS.blue,
    },
    amountInput: {
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        borderRadius: 7,
        padding: 11,
        marginBottom: 12,
        color: COLORS.text,
    },
    noteInput: {
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        borderRadius: 7,
        padding: 11,
        minHeight: 70,
        textAlignVertical: 'top',
        marginBottom: 12,
        color: COLORS.text,
    },

    // =========================
    // BILL IMAGE PICKER
    // =========================
    billSection: {
        marginBottom: 16,
    },
    billSectionLabel: {
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 8,
    },
    uploadBox: {
        borderWidth: 1,
        borderColor: COLORS.blue,
        borderStyle: 'dashed',
        borderRadius: 10,
        padding: 14,
        alignItems: 'center',
        backgroundColor: COLORS.uploadBg,
    },
    uploadBoxText: {
        color: COLORS.blue,
        fontWeight: '600',
    },
    billPreviewContainer: {
        marginTop: 12,
    },
    billImage: {
        width: '100%',
        height: 220,
        borderRadius: 10,
        overflow: 'hidden',
    },
    removeImageButton: {
        marginTop: 8,
        padding: 9,
        alignItems: 'center',
    },
    removeImageText: {
        color: COLORS.danger,
        fontWeight: '600',
    },
    billHintText: {
        color: COLORS.subtle,
        fontSize: 12,
        marginTop: 8,
    },
    submitPaymentButton: {
        backgroundColor: COLORS.green,
        borderRadius: 8,
        padding: 14,
        alignItems: 'center',
    },
    closeModalButton: {
        padding: 13,
        alignItems: 'center',
    },
    closeModalText: {
        color: COLORS.muted,
    },

    // =========================
    // TRANSACTION HISTORY SCREEN
    // =========================
    historyContainer: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    historyScreenTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.heading,
        marginBottom: 10,
    },
    filterHeader: {
        zIndex: 10,
        backgroundColor: COLORS.screenBg,
        paddingBottom: 4,
    },
    historyListContent: {
        paddingBottom: 24,
    },
    historyCard: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 8,
        marginBottom: 12,
        shadowColor: COLORS.shadow,
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    historyCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    historyServiceTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.blue,
        flex: 1,
    },
    historyStatusBadge: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.primary,
        textTransform: 'uppercase',
    },
    historyCustomerText: {
        color: COLORS.text,
        marginTop: 6,
    },
    historyCustomerBold: {
        fontWeight: 'bold',
    },
    historyPriceText: {
        color: COLORS.secondaryText,
        marginTop: 2,
    },
    historyHintText: {
        color: COLORS.subtle,
        fontSize: 11,
        marginTop: 6,
    },

    statusPending: {
        color: '#1E8E3E',
    },
    statusActive: {
        color: '#007AFF',
    },
    statusPayment: {
        color: '#D97706',
    },
    statusCompleted: {
        color: '#111827',
    },
    statusMuted: {
        color: '#6B7280',
    },
    statusDisputed: {
        color: '#DC2626',
    },
    // =========================
    // CUSTOMER BOOKING DETAIL
    // =========================
    detailStatusText: {
        marginTop: 7,
        fontWeight: 'bold',
    },
    metaInfoText: {
        color: COLORS.subtle,
        fontSize: 10,
        marginTop: 6,
    },
    infoStatusBox: {
        backgroundColor: COLORS.selectedBg,
        padding: 14,
        borderRadius: 8,
        marginBottom: 14,
    },
    infoStatusText: {
        color: COLORS.blue,
        fontWeight: '600',
        textAlign: 'center',
    },
    completedBannerBox: {
        backgroundColor: '#ECFDF5',
        padding: 14,
        borderRadius: 8,
        marginBottom: 14,
    },
    completedBannerText: {
        color: '#065F46',
        fontWeight: '600',
        textAlign: 'center',
    },
    mutedBannerBox: {
        backgroundColor: COLORS.infoBg,
        padding: 14,
        borderRadius: 8,
        marginBottom: 14,
    },
    mutedBannerText: {
        color: COLORS.secondaryText,
        fontWeight: '600',
        textAlign: 'center',
    },
    paymentReceiptCard: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 8,
        marginTop: 14,
    },
    receiptDetailText: {
        color: COLORS.text,
        marginTop: 4,
    },
    backFallbackButton: {
        marginTop: 14,
        backgroundColor: COLORS.blue,
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 8,
    },
    phoneIcon: {
        // paddingLeft: 16,
        // marginLeft: 5,
        marginTop: 7,
    },
    callIconButton: {

        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },

    detailTopBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        gap: 10,
    },
    detailBackButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    detailTopTitle: {
        flex: 1,
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text || '#111827',
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
    },
    statusBadgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    badgePending: {
        backgroundColor: '#FEF3C7',
    },
    badgePendingText: {
        color: '#B45309',
    },
    badgeActive: {
        backgroundColor: '#DBEAFE',
    },
    badgeActiveText: {
        color: '#1D4ED8',
    },
    badgePayment: {
        backgroundColor: '#E0E7FF',
    },
    badgePaymentText: {
        color: '#4338CA',
    },
    badgeCompleted: {
        backgroundColor: '#DCFCE7',
    },
    badgeCompletedText: {
        color: '#15803D',
    },
    badgeDisputed: {
        backgroundColor: '#FEE2E2',
    },
    badgeDisputedText: {
        color: '#B91C1C',
    },
    badgeMuted: {
        backgroundColor: '#F3F4F6',
    },
    badgeMutedText: {
        color: '#4B5563',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        paddingVertical: 6,
    },
    infoColumn: {
        marginTop: 8,
    },
    infoLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '500',
        marginRight: 10,
    },
    infoValue: {
        fontSize: 14,
        color: '#111827',
        fontWeight: '600',
    },
    noteBoxText: {
        marginTop: 6,
        fontSize: 14,
        color: '#1F2937',
        backgroundColor: '#F9FAFB',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        lineHeight: 20,
    },
    outsideSectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111827',
        marginTop: 4,
        marginBottom: 8,
    },
    userActionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        // marginBottom: 18,
    },
    userCardFlex: {
        flex: 1,
    },
    callSquareButton: {
        width: 52,
        height: 52,
        borderRadius: 12,
        backgroundColor: COLORS.blue || '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    noteDangerText: {
        color: COLORS.danger,
        fontSize: 14,
        fontWeight: '500',
        flexShrink: 1,
        marginLeft: 12,
        textAlign: 'right',
    },
});