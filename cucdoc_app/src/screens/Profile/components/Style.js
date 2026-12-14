
import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#E63946',
  primaryLight: '#FDEBEC',
  background: '#F0F4F8',
  card: '#FFFFFF',
  text: '#243447',
  textSecondary: '#718096',
  border: '#E2E8F0',
  success: '#238636',
  successLight: '#E6F4EA',
  warning: '#946200',
  warningLight: '#FFF4D6',
  danger: '#C5221F',
  dangerLight: '#FFF1F0',
  muted: '#64748B',
};

export const SERVICE_SWITCH_TRACK = {
  false: '#CBD5E0',
  true: '#F4A0A5',
};

export const Styles = StyleSheet.create({
  // Common
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 16,
  },
  screenScroll: {
    flex: 1,
  },
  screenContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 16,
  },
  sectionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 15,
    marginBottom: 5,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  bodyText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 5,
  },
  mutedText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  logoutButton: {
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    height: 20,
  },

  requiredField: {

    // borderWidth: 1,
    // borderColor: 'blue',

    color: COLORS.danger,
    fontSize: 18,
  },

  // Profile
  profileContent: {
    paddingTop: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  accountLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    width: 82,
  },
  accountValue: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  bannedCard: {
    backgroundColor: COLORS.dangerLight,
    borderColor: '#FFD6D2',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  bannedText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 21,
  },
  busyCard: {
    backgroundColor: COLORS.warningLight,
    borderColor: '#F1D58A',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  busyTitle: {
    color: COLORS.warning,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 5,
  },
  busyDescription: {
    color: COLORS.warning,
    fontSize: 7,
    lineHeight: 10,
  },
  statusPicker: {
    marginTop: 8,
    marginBottom: 12,
  },
  statusPickerLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  statusPickerValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  statusHint: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
    marginTop: 0,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#E5EBF2',
    borderRadius: 14,
    // marginVertical: 5,
    marginBottom: 5,
    paddingHorizontal: 5,
  },
  tabItem: {
    flex: 1,
    minHeight: 42,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },
  activeTabItem: {
    backgroundColor: COLORS.card,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  tabContent: {
    flex: 1,
    minHeight: 300,
  },
  tabContentInner: {
    flex: 1,
  },
  bookingsContainer: {
    flex: 1,
  },

  // Add/Edit service form
  editServiceScroll: {
    flex: 1,
  },
  editServiceContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  editServiceHeader: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 6,
  },
  editServiceSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  editServiceCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  editServiceSectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  editServiceLockedCard: {
    backgroundColor: COLORS.dangerLight,
    borderColor: '#FFD6D2',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  editServiceLockedTitle: {
    color: COLORS.danger,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  editServiceLockedText: {
    color: '#8F2D28',
    fontSize: 13,
    lineHeight: 20,
  },
  editServiceImagePicker: {
    height: 200,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D9E2EC',
    borderStyle: 'dashed',
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  editServicePreviewImage: {
    width: '100%',
    height: '100%',
  },
  editServiceImageOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(36, 52, 71, 0.58)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  editServiceImageOverlayText: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: '700',
  },
  editServiceHint: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },
  editServiceStatusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  editServiceStatusInfo: {
    flex: 1,
    paddingRight: 12,
  },
  editServiceStatusTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 5,
  },
  editServiceStatusDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  addServiceFieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    
  },
  addServiceInput: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 10,
  },
  addServiceDescriptionInput: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  addServiceImagePicker: {
    height: 190,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D9E2EC',
    borderStyle: 'dashed',
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 18,
  },
  pickImgBtnText: {
    color: '#007AFF',
    marginLeft: 5,
    // borderWidth: 1,
    // borderColor: '#007AFF',
    // paddingHorizontal: 10,
    // height: 30,
    
  },

  addServiceImage: {
    width: '100%',
    height: '100%',
  },
  addServiceImagePlaceholder: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '700',
  },
  addServiceSaveButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  addServiceSaveButtonDisabled: {
    opacity: 0.65,
  },
  addServiceSaveButtonText: {
    color: COLORS.card,
    fontSize: 15,
    fontWeight: '800',
  },

  // UserServiceList
  serviceTabContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.background,
  },
  serviceTabScroll: {
    flex: 1,
  },
  serviceListContent: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 36,
  },
  serviceActionWrapper: {
    marginBottom: 14,
  },
  serviceLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  serviceEmptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: 30,
    fontSize: 14,
    lineHeight: 21,
  },

  // ItemService
  serviceItemCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  serviceItemImageContainer: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  serviceItemImage: {
    width: '100%',
    height: '100%',
  },
  serviceItemImagePlaceholder: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  serviceItemBody: {
    padding: 14,
  },
  serviceItemTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 6,
  },
  serviceItemPrice: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  serviceItemDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  serviceItemStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 10,
    backgroundColor: COLORS.successLight,
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden',
  },
  serviceItemStatusDisabled: {
    backgroundColor: '#EDF0F4',
    color: COLORS.muted,
  },
  serviceItemStatusLocked: {
    backgroundColor: COLORS.dangerLight,
    color: COLORS.danger,
  },
  serviceItemAction: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceItemActionText: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: '800',
  },
  previewThumb: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },

  // =========================
    // SCREEN CHROME (NAVIGATE & POPUP)
    // =========================
    chromeTopBarNavigate: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 6,
    },
    chromeTopBarPopup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 6,
    },
    chromeIconButton: {
        padding: 6,
    },
    chromeBottomFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    chromeBottomTitle: {
        marginLeft: 8,
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.primary,
    },

    // =========================
    // PROFILE SCREEN (HUB + POPUPS)
    // =========================
    profileScrollContent: {
        paddingBottom: 24,
    },
    profileHeroSection: {
        alignItems: 'center',
        // paddingHorizontal: 20,
        // paddingTop: 12,
        // paddingBottom: 18,
        backgroundColor: COLORS.surface,
        // borderBottomWidth: 1,
        // borderBottomColor: COLORS.border,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 10,
    },
    profileAvatarImage: {
        width: 92,
        height: 92,
        borderRadius: 46,
        backgroundColor: COLORS.infoBg,
    },
    avatarChangeBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileNameText: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text,
    },
    profileSubText: {
        fontSize: 13,
        color: COLORS.subtle,
        marginTop: 3,
    },
    profileBalanceText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.primary,
        marginTop: 6,
    },
    statusSwitchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: COLORS.infoBg,
    },
    statusSwitchLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
    },
    profileMenuList: {
        marginTop: 12,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: COLORS.border,
    },
    profileMenuRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 18,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    profileMenuRowLast: {
        borderBottomWidth: 0,
    },
    profileMenuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    profileMenuLabel: {
        marginLeft: 12,
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.text,
    },
    profileMenuLogoutText: {
        marginLeft: 12,
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.danger,
    },
    popupScreenContainer: {
        flex: 1,
        backgroundColor: COLORS.surface,
    },
    popupBodyScroll: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 8,
    },
    popupHeading: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 14,
    },
    popupInput: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: COLORS.text,
        backgroundColor: COLORS.white,
        marginBottom: 12,
    },
    popupMultilineInput: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: COLORS.text,
        backgroundColor: COLORS.white,
        minHeight: 84,
        textAlignVertical: 'top',
        marginBottom: 12,
    },
    popupSaveButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 13,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 6,
        marginBottom: 20,
    },
    popupSaveButtonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: '700',
    },

    appBtnBase: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    appBtnPrimary: {
        backgroundColor: COLORS.primary,
    },
    appBtnDanger: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.danger,
    },
    appBtnOutline: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    appBtnTextBase: {
        fontSize: 15,
        fontWeight: '700',
    },
    appBtnTextPrimary: {
        color: COLORS.white,
    },
    appBtnTextDanger: {
        color: COLORS.danger,
    },
    appBtnTextOutline: {
        color: COLORS.primary,
    },
    inputFieldGroup: {
        marginBottom: 4,
    },
    popupSaveSpacer: {
        marginTop: 6,
        marginBottom: 20,
    },
});
