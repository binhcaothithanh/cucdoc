import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
    User,
    Landmark,
    KeyRound,
    CalendarCheck,
    ClipboardList,
    LogOut,
    ChevronRight,
} from 'lucide-react-native';
import { Styles, COLORS } from './Style';

export default function ProfileMenuZone({
    isProvider,
    onOpenPersonal,
    onOpenBank,
    onOpenPassword,
    onOpenProviderBookings,
    onOpenCustomerBookings,
    onLogout,
}) {
    return (
        <View style={Styles.profileMenuList}>
            <TouchableOpacity style={Styles.profileMenuRow} onPress={onOpenPersonal}>
                <View style={Styles.profileMenuLeft}>
                    <User size={20} color={COLORS.text} />
                    <Text style={Styles.profileMenuLabel}>Thông tin cá nhân</Text>
                </View>
                <ChevronRight size={20} color={COLORS.subtle} />
            </TouchableOpacity>

            <TouchableOpacity style={Styles.profileMenuRow} onPress={onOpenBank}>
                <View style={Styles.profileMenuLeft}>
                    <Landmark size={20} color={COLORS.text} />
                    <Text style={Styles.profileMenuLabel}>Thông tin ngân hàng</Text>
                </View>
                <ChevronRight size={20} color={COLORS.subtle} />
            </TouchableOpacity>

            <TouchableOpacity style={Styles.profileMenuRow} onPress={onOpenPassword}>
                <View style={Styles.profileMenuLeft}>
                    <KeyRound size={20} color={COLORS.text} />
                    <Text style={Styles.profileMenuLabel}>Đổi mật khẩu</Text>
                </View>
                <ChevronRight size={20} color={COLORS.subtle} />
            </TouchableOpacity>

            {isProvider && (
                <TouchableOpacity
                    style={Styles.profileMenuRow}
                    onPress={onOpenProviderBookings}
                >
                    <View style={Styles.profileMenuLeft}>
                        <CalendarCheck size={20} color={COLORS.text} />
                        <Text style={Styles.profileMenuLabel}>Lịch đặt</Text>
                    </View>
                    <ChevronRight size={20} color={COLORS.subtle} />
                </TouchableOpacity>
            )}
            {!isProvider && (
                <TouchableOpacity
                    style={Styles.profileMenuRow}
                    onPress={onOpenCustomerBookings}
                >
                    <View style={Styles.profileMenuLeft}>
                        <ClipboardList size={20} color={COLORS.text} />
                        <Text style={Styles.profileMenuLabel}>Xem đơn dịch vụ của tôi</Text>
                    </View>
                    <ChevronRight size={20} color={COLORS.subtle} />
                </TouchableOpacity>

            )}

            <TouchableOpacity
                style={[Styles.profileMenuRow, Styles.profileMenuRowLast]}
                onPress={onLogout}
            >
                <View style={Styles.profileMenuLeft}>
                    <LogOut size={20} color={COLORS.danger} />
                    <Text style={Styles.profileMenuLogoutText}>Đăng xuất</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}