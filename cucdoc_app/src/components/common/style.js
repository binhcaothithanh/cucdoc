import { StyleSheet, Platform } from 'react-native';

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

export const Styles = StyleSheet.create({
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

    inputFieldGroup: {
        marginBottom: 14,
        width: '100%',
    },
    fieldLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 6,
    },
    popupInput: {
        height: 44,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        paddingHorizontal: 12,
        fontSize: 14,
        color: COLORS.text,
        backgroundColor: COLORS.surface,
    },
    popupMultilineInput: {
        minHeight: 88,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingTop: 10,
        paddingBottom: 10,
        fontSize: 14,
        color: COLORS.text,
        backgroundColor: COLORS.surface,
        textAlignVertical: 'top',
    },
});

