import React from 'react';
import { Modal, ScrollView, Text } from 'react-native';
import { UserCog, CreditCard, ShieldCheck } from 'lucide-react-native';
import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
import AppTextInput from '../../../components/common/AppTextInput';
import AppButton from '../../../components/common/AppButton';
import { ScreenTopBar, ScreenBottomTag } from '../../../components/zones/ScreenChrome';
import { Styles } from './Style';

export default function ProfileEditModalsZone({
    activeModal,
    onClose,
    saving,
    personal,
    onChangePersonal,
    onSavePersonal,
    bank,
    onChangeBank,
    onSaveBank,
    password,
    onChangePassword,
    onSavePassword,
}) {
    return (
        <>
            <Modal
                visible={activeModal === 'personal'}
                animationType="slide"
                onRequestClose={onClose}
            >
                <SafeAreaContainer style={Styles.popupScreenContainer}>
                    <ScreenTopBar mode="popup" onClose={onClose} />
                    <ScrollView style={Styles.popupBodyScroll} keyboardShouldPersistTaps="handled">
                        <Text style={Styles.popupHeading}>Thông tin cá nhân</Text>
                        <AppTextInput
                            label="Họ và tên"
                            value={personal.fullName}
                            onChangeText={(v) => onChangePersonal('fullName', v)}
                            placeholder="Nhập họ và tên"
                        />
                        <AppTextInput
                            label="Địa chỉ"
                            value={personal.address}
                            onChangeText={(v) => onChangePersonal('address', v)}
                            placeholder="Nhập địa chỉ"
                        />
                        <AppTextInput
                            label="Giới thiệu (Bio)"
                            value={personal.bio}
                            onChangeText={(v) => onChangePersonal('bio', v)}
                            placeholder="Mô tả ngắn về bạn..."
                            multiline
                        />
                        <AppButton
                            title="Lưu thông tin"
                            onPress={onSavePersonal}
                            loading={saving}
                            style={Styles.popupSaveSpacer}
                        />
                    </ScrollView>
                    <ScreenBottomTag title="Personal Info" icon={UserCog} />
                </SafeAreaContainer>
            </Modal>

            <Modal
                visible={activeModal === 'bank'}
                animationType="slide"
                onRequestClose={onClose}
            >
                <SafeAreaContainer style={Styles.popupScreenContainer}>
                    <ScreenTopBar mode="popup" onClose={onClose} />
                    <ScrollView style={Styles.popupBodyScroll} keyboardShouldPersistTaps="handled">
                        <Text style={Styles.popupHeading}>Thông tin ngân hàng</Text>
                        <AppTextInput
                            label="Tên ngân hàng"
                            value={bank.bankName}
                            onChangeText={(v) => onChangeBank('bankName', v)}
                            placeholder="Ví dụ: Vietcombank, MB Bank..."
                        />
                        <AppTextInput
                            label="Số tài khoản"
                            value={bank.bankAccountNumber}
                            onChangeText={(v) => onChangeBank('bankAccountNumber', v)}
                            placeholder="Nhập số tài khoản"
                            keyboardType="number-pad"
                        />
                        <AppTextInput
                            label="Chủ tài khoản"
                            value={bank.bankAccountHolder}
                            onChangeText={(v) => onChangeBank('bankAccountHolder', v)}
                            placeholder="Tên in hoa không dấu"
                        />
                        <AppButton
                            title="Lưu ngân hàng"
                            onPress={onSaveBank}
                            loading={saving}
                            style={Styles.popupSaveSpacer}
                        />
                    </ScrollView>
                    <ScreenBottomTag title="Bank Info" icon={CreditCard} />
                </SafeAreaContainer>
            </Modal>

            <Modal
                visible={activeModal === 'password'}
                animationType="slide"
                onRequestClose={onClose}
            >
                <SafeAreaContainer style={Styles.popupScreenContainer}>
                    <ScreenTopBar mode="popup" onClose={onClose} />
                    <ScrollView style={Styles.popupBodyScroll} keyboardShouldPersistTaps="handled">
                        <Text style={Styles.popupHeading}>Đổi mật khẩu</Text>
                        <AppTextInput
                            label="Mật khẩu hiện tại"
                            value={password.currentPassword}
                            onChangeText={(v) => onChangePassword('currentPassword', v)}
                            placeholder="Nhập mật khẩu hiện tại"
                            secureTextEntry
                        />
                        <AppTextInput
                            label="Mật khẩu mới"
                            value={password.newPassword}
                            onChangeText={(v) => onChangePassword('newPassword', v)}
                            placeholder="Ít nhất 6 ký tự"
                            secureTextEntry
                        />
                        <AppTextInput
                            label="Xác nhận mật khẩu mới"
                            value={password.confirmPassword}
                            onChangeText={(v) => onChangePassword('confirmPassword', v)}
                            placeholder="Nhập lại mật khẩu mới"
                            secureTextEntry
                        />
                        <AppButton
                            title="Cập nhật mật khẩu"
                            onPress={onSavePassword}
                            loading={saving}
                            style={Styles.popupSaveSpacer}
                        />
                    </ScrollView>
                    <ScreenBottomTag title="Change Password" icon={ShieldCheck} />
                </SafeAreaContainer>
            </Modal>
        </>
    );
}