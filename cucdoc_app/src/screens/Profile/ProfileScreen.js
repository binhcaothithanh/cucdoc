
// import React, { useEffect, useState } from 'react';
// import { View, Text, Alert, TouchableOpacity } from 'react-native';
// import { useSelector, useDispatch } from 'react-redux';

// import CustomPicker from '../../components/common/CustomPicker';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import { styles as Styles } from './Style';
// import { updateProviderStatus, logoutUser } from '../../store/slices/authSlice';
// import UserServiceListSmall from './components/UserServiceListSmall';
// import UserPostList from './components/UserPostList';
// import CustomButton from '../../components/common/CustomButton';
// export default function ProfileScreen({ navigation }) {
//     const dispatch = useDispatch();
//     const userInfo = useSelector((state) => state.auth.userInfo);

//     const [availability, setAvailability] = useState(
//         userInfo?.status || 'available'
//     );
//     const [activeTab, setActiveTab] = useState(2);

//     useEffect(() => {
//         if (userInfo?.status) {
//             setAvailability(userInfo.status);
//         }
//     }, [userInfo?.status]);

//     const isBanned = userInfo?.status === 'banned';

//     const availabilityOptions = [
//         { label: '🟢 Sẵn sàng nhận yêu cầu', value: 'available' },
//         { label: '🟡 Tạm bận', value: 'busy' },
//     ];

//     const handleStatusChange = async (newStatus) => {
//         if (isBanned) {
//             Alert.alert(
//                 'Thông báo',
//                 'Tài khoản của bạn đang bị hạn chế bởi quản trị viên.'
//             );
//             return;
//         }

//         const previousStatus = availability;
//         setAvailability(newStatus);

//         const result = await dispatch(updateProviderStatus({ status: newStatus }));

//         if (updateProviderStatus.rejected.match(result)) {
//             setAvailability(previousStatus);
//             Alert.alert(
//                 'Cập nhật thất bại',
//                 result.payload || 'Không thể cập nhật trạng thái.'
//             );
//         }
//     };

//     const renderTab = (tab, label) => (
//         <TouchableOpacity
//             key={tab}
//             style={[
//                 Styles.tabItem,
//                 activeTab === tab && Styles.activeTabItem,
//             ]}
//             onPress={() => setActiveTab(tab)}
//             activeOpacity={0.8}
//         >
//             <Text
//                 style={[
//                     Styles.tabText,
//                     activeTab === tab && Styles.activeTabText,
//                 ]}
//             >
//                 {label}
//             </Text>
//         </TouchableOpacity>
//     );
//     console.log('ProfileScreen render, userInfo:', userInfo);
//     return (
//         <SafeAreaContainer style={Styles.safeAreaContainer}>
//             {/* <ScrollView
//         style={Styles.screenScroll}
//         contentContainerStyle={Styles.profileContent}
//         showsVerticalScrollIndicator={false}
//       > */}


//             <View style={Styles.sectionCard}>
//                 <View style={Styles.accountRow}>
//                     <Text style={Styles.accountLabel}>Chủ tk</Text>
//                     <Text style={Styles.accountValue}>
//                         {userInfo?.full_name}
//                     </Text>

//                 </View>
//                 {/* <View style={Styles.logoutButton}> */}
//                     <CustomButton
//                         title="Đăng xuất"
//                         onPress={() => dispatch(logoutUser())}
//                         isLoading={false}
//                         type="secondary"
//                     />
//                 {/* </View> */}
//                 <View style={Styles.accountRow}>
//                     <Text style={Styles.accountLabel}>Số điện thoại</Text>
//                     <Text style={Styles.accountValue}>
//                         {userInfo?.phone || 'Chưa cập nhật'}
//                     </Text>
//                 </View>

//                 <View style={Styles.accountRow}>
//                     <Text style={Styles.accountLabel}>ID</Text>
//                     <Text style={Styles.accountValue}>
//                         {userInfo?.id ? `#${userInfo.id}` : '—'}
//                     </Text>
//                 </View>

//                 <View style={Styles.accountRow}>
//                     <Text style={Styles.accountLabel}>Vai trò</Text>
//                     <Text style={Styles.accountValue}>
//                         {userInfo?.role === 'provider'
//                             ? 'Thợ / Huấn luyện viên'
//                             : 'Khách hàng'}
//                     </Text>
//                 </View>
//             </View>

//             {isBanned && (
//                 <View style={Styles.bannedCard}>
//                     <Text style={Styles.bannedText}>
//                         ⛔ Tài khoản đang bị hạn chế. Bạn không thể nhận yêu cầu dịch vụ mới.
//                     </Text>
//                 </View>
//             )}

//             {userInfo?.role === 'provider' && !isBanned && (
//                 <View style={Styles.sectionCard}>
//                     <Text style={Styles.sectionTitle}>
//                         Trạng thái phục vụ
//                     </Text>

//                     <CustomPicker
//                         style={Styles.statusPicker}
//                         styleValue={Styles.statusPickerValue}
//                         value={availability}
//                         options={availabilityOptions}
//                         onSelect={handleStatusChange}
//                     />
//                     <Text style={Styles.statusHint}>
//                         Bạn có thể tự chuyển giữa Sẵn sàng và Tạm bận. Nếu đang có đơn
//                         accepted hoặc in_progress, máy chủ sẽ từ chối thay đổi trạng thái.
//                     </Text>
//                 </View>
//             )}

//             <View style={Styles.tabBar}>
//                 {userInfo?.role === 'provider' && renderTab(1, 'Bài viết')}
//                 {renderTab(2, 'Lịch đặt')}
//                 {userInfo?.role === 'provider' && renderTab(3, 'Dịch vụ')}
//             </View>

//             <View style={Styles.tabContent}>
//                 {activeTab === 1 && userInfo?.role === 'provider' && (
//                     <View style={Styles.tabContentInner}>
//                         <UserPostList navigation={navigation} />
//                     </View>
//                 )}

//                 {activeTab === 2 && (
//                     <View style={Styles.bookingsContainer}>
//                         <TouchableOpacity
//                             onPress={() => navigation.navigate(
//                                 userInfo?.role === 'provider'
//                                     ? 'ProviderBookings'
//                                     : 'CustomerBookings'
//                             )}
//                             style={{
//                                 backgroundColor: '#007AFF',
//                                 padding: 13,
//                                 borderRadius: 8,
//                                 alignItems: 'center',
//                             }}
//                         >
//                             <Text style={{ color: '#fff', fontWeight: 'bold' }}>
//                                 {userInfo?.role === 'provider'
//                                     ? 'Quản lý yêu cầu dịch vụ'
//                                     : 'Xem đơn dịch vụ của tôi'}
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 {activeTab === 3 && userInfo?.role === 'provider' && (
//                     <View style={Styles.tabContentInner}>
//                         <UserServiceListSmall navigation={navigation} isTab />
//                     </View>
//                 )}
//             </View>
//         </SafeAreaContainer>
//     );
// }

import React, { useCallback, useEffect, useState } from 'react';
import {
    ScrollView,
    Alert,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { User } from 'lucide-react-native';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import { ScreenTopBar } from '../../components/zones/ScreenChrome';
import ProfileHeaderZone from './components/ProfileHeaderZone';
import ProfileMenuZone from './components/ProfileMenuZone';
import ProfileEditModalsZone from './components/ProfileEditModalsZone';
import useAppImagePicker from '../../hooks/useAppImagePicker';
import {
    fetchProfile,
    updateProfile,
    uploadAvatar,
    changePassword,
} from '../../store/slices/profileSlice';
import { logoutUser } from '../../store/slices/authSlice';
import { styles as Styles, COLORS } from './Style';

export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const { profileInfo, isLoading, actionLoading } = useSelector((state) => state.profile);
    const authUser = useSelector((state) => state.auth?.user);

    const [refreshing, setRefreshing] = useState(false);
    const [activeModal, setActiveModal] = useState(null);

    const [personal, setPersonal] = useState({
        fullName: '',
        bio: '',
        address: '',
    });

    const [bank, setBank] = useState({
        bankName: '',
        bankAccountNumber: '',
        bankAccountHolder: '',
    });

    const [password, setPassword] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const pickedAssetRef = React.useRef(null);

    const { pickImage, isPicking } = useAppImagePicker({
        allowsEditing: true,
        quality: 0.85,
        selectionLimit: 1,
        onImagePicked: (pickedAsset) => {
            pickedAssetRef.current = pickedAsset;
        },
    });
    const syncFromData = useCallback((data) => {
        if (!data) return;
        setPersonal({
            fullName: data.full_name || '',
            bio: data.bio || '',
            address: data.address || '',
        });
        setBank({
            bankName: data.bank_name || '',
            bankAccountNumber: data.bank_account_number || '',
            bankAccountHolder: data.bank_account_holder || '',
        });
    }, []);

    useEffect(() => {
        dispatch(fetchProfile());
    }, [dispatch]);

    useEffect(() => {
        syncFromData(profileInfo || authUser);
    }, [profileInfo, authUser, syncFromData]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await dispatch(fetchProfile());
        setRefreshing(false);
    };

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('HomeTab', { screen: 'HomeScreen' });
        }
    };

    const handlePickAvatar = async () => {
        pickedAssetRef.current = null;
        const uri = await pickImage();
        if (!uri) return;

        const asset = pickedAssetRef.current;
        const formData = new FormData();
        formData.append('avatar', {
            uri: asset?.uri || uri,
            name: asset?.fileName || `avatar_${Date.now()}.jpg`,
            type: asset?.mimeType || 'image/jpeg',
        });

        const result = await dispatch(uploadAvatar(formData));
        if (uploadAvatar.fulfilled.match(result)) {
            // Alert.alert('Thành công', 'Đã cập nhật ảnh đại diện.');
        } else {
            Alert.alert('Lỗi', result.payload || 'Không thể đổi avatar.');
        }
    };

    const handleToggleStatus = async (nextStatus) => {
        const result = await dispatch(updateProfile({ status: nextStatus }));
        if (!updateProfile.fulfilled.match(result)) {
            Alert.alert('Lỗi', result.payload || 'Không thể cập nhật trạng thái.');
        }
    };

    const handleSavePersonal = async () => {
        const result = await dispatch(
            updateProfile({
                full_name: personal.fullName.trim(),
                bio: personal.bio.trim(),
                address: personal.address.trim(),
            })
        );
        if (updateProfile.fulfilled.match(result)) {
            setActiveModal(null);
            Alert.alert('Thành công', 'Đã cập nhật thông tin cá nhân.');
        } else {
            Alert.alert('Lỗi', result.payload || 'Không thể lưu thông tin cá nhân.');
        }
    };

    const handleSaveBank = async () => {
        const result = await dispatch(
            updateProfile({
                bank_name: bank.bankName.trim(),
                bank_account_number: bank.bankAccountNumber.trim(),
                bank_account_holder: bank.bankAccountHolder.trim(),
            })
        );
        if (updateProfile.fulfilled.match(result)) {
            setActiveModal(null);
            Alert.alert('Thành công', 'Đã cập nhật thông tin ngân hàng.');
        } else {
            Alert.alert('Lỗi', result.payload || 'Không thể lưu thông tin ngân hàng.');
        }
    };

    const handleSavePassword = async () => {
        if (!password.currentPassword || !password.newPassword) {
            Alert.alert('Thiếu thông tin', 'Vui lòng nhập mật khẩu hiện tại và mật khẩu mới.');
            return;
        }
        if (password.newPassword.length < 6) {
            Alert.alert('Mật khẩu yếu', 'Mật khẩu mới cần ít nhất 6 ký tự.');
            return;
        }
        if (password.newPassword !== password.confirmPassword) {
            Alert.alert('Không khớp', 'Xác nhận mật khẩu mới chưa trùng khớp.');
            return;
        }

        const result = await dispatch(
            changePassword({
                current_password: password.currentPassword,
                new_password: password.newPassword,
                confirm_password: password.confirmPassword,
            })
        );
        if (changePassword.fulfilled.match(result)) {
            setPassword({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setActiveModal(null);
            Alert.alert('Thành công', 'Đã đổi mật khẩu.');
        } else {
            Alert.alert('Lỗi', result.payload || 'Không thể đổi mật khẩu.');
        }
    };

    const handleLogout = () => {
        Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất khỏi tài khoản?', [
            { text: 'Hủy', style: 'cancel' },
            {
                text: 'Đăng xuất',
                style: 'destructive',
                onPress: () => dispatch(logoutUser()),
            },
        ]);
    };

    const currentUser = profileInfo || authUser || {};
    const isProvider = currentUser.role === 'provider';
    console.log('ProfileScreen render, currentUser:', currentUser, 'isProvider:', isProvider);
    if (isLoading && !profileInfo && !authUser) {
        return (
            <SafeAreaContainer style={Styles.centeredContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </SafeAreaContainer>
        );
    }

    return (
        <SafeAreaContainer style={Styles.screenContainer}>
            {/* <ScreenTopBar mode="navigate" onBack={handleBack} /> */}

            <ScrollView
                contentContainerStyle={Styles.profileScrollContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                }
            >
                <ProfileHeaderZone
                    user={currentUser}
                    isProvider={isProvider}
                    onToggleStatus={handleToggleStatus}
                    onPickAvatar={handlePickAvatar}
                    isAvatarBusy={isPicking || actionLoading}
                />

                <ProfileMenuZone
                    isProvider={isProvider}
                    onOpenPersonal={() => setActiveModal('personal')}
                    onOpenBank={() => setActiveModal('bank')}
                    onOpenPassword={() => setActiveModal('password')}
                    onOpenProviderBookings={() => navigation.navigate('ProviderBookings')}
                    onOpenCustomerBookings={() => navigation.navigate('CustomerBookings')}
                    onLogout={handleLogout}
                />
            </ScrollView>

            {/* <ScreenBottomTag title="Profile" icon={User} /> */}

            <ProfileEditModalsZone
                activeModal={activeModal}
                onClose={() => setActiveModal(null)}
                saving={actionLoading}
                personal={personal}
                onChangePersonal={(k, v) => setPersonal((prev) => ({ ...prev, [k]: v }))}
                onSavePersonal={handleSavePersonal}
                bank={bank}
                onChangeBank={(k, v) => setBank((prev) => ({ ...prev, [k]: v }))}
                onSaveBank={handleSaveBank}
                password={password}
                onChangePassword={(k, v) => setPassword((prev) => ({ ...prev, [k]: v }))}
                onSavePassword={handleSavePassword}
            />
        </SafeAreaContainer>
    );
}