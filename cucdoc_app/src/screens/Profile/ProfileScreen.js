
import React, { useEffect, useState } from 'react';
import { View, Text, Alert, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import CustomPicker from '../../components/common/CustomPicker';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { styles as Styles } from './Style';
import { updateProviderStatus, logoutUser } from '../../store/slices/authSlice';
import UserServiceListSmall from './components/UserServiceListSmall';
import UserPostList from './components/UserPostList';
import CustomButton from '../../components/common/CustomButton';
export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);

    const [availability, setAvailability] = useState(
        userInfo?.status || 'available'
    );
    const [activeTab, setActiveTab] = useState(2);

    useEffect(() => {
        if (userInfo?.status) {
            setAvailability(userInfo.status);
        }
    }, [userInfo?.status]);

    const isBanned = userInfo?.status === 'banned';

    const availabilityOptions = [
        { label: '🟢 Sẵn sàng nhận yêu cầu', value: 'available' },
        { label: '🟡 Tạm bận', value: 'busy' },
    ];

    const handleStatusChange = async (newStatus) => {
        if (isBanned) {
            Alert.alert(
                'Thông báo',
                'Tài khoản của bạn đang bị hạn chế bởi quản trị viên.'
            );
            return;
        }

        const previousStatus = availability;
        setAvailability(newStatus);

        const result = await dispatch(updateProviderStatus({ status: newStatus }));

        if (updateProviderStatus.rejected.match(result)) {
            setAvailability(previousStatus);
            Alert.alert(
                'Cập nhật thất bại',
                result.payload || 'Không thể cập nhật trạng thái.'
            );
        }
    };

    const renderTab = (tab, label) => (
        <TouchableOpacity
            key={tab}
            style={[
                Styles.tabItem,
                activeTab === tab && Styles.activeTabItem,
            ]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.8}
        >
            <Text
                style={[
                    Styles.tabText,
                    activeTab === tab && Styles.activeTabText,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
    console.log('ProfileScreen render, userInfo:', userInfo);
    return (
        <SafeAreaContainer style={Styles.safeAreaContainer}>
            {/* <ScrollView
        style={Styles.screenScroll}
        contentContainerStyle={Styles.profileContent}
        showsVerticalScrollIndicator={false}
      > */}


            <View style={Styles.sectionCard}>
                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>Chủ tk</Text>
                    <Text style={Styles.accountValue}>
                        {userInfo?.full_name}
                    </Text>

                </View>
                {/* <View style={Styles.logoutButton}> */}
                    <CustomButton
                        title="Đăng xuất"
                        onPress={() => dispatch(logoutUser())}
                        isLoading={false}
                        type="secondary"
                    />
                {/* </View> */}
                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>Số điện thoại</Text>
                    <Text style={Styles.accountValue}>
                        {userInfo?.phone || 'Chưa cập nhật'}
                    </Text>
                </View>

                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>ID</Text>
                    <Text style={Styles.accountValue}>
                        {userInfo?.id ? `#${userInfo.id}` : '—'}
                    </Text>
                </View>

                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>Vai trò</Text>
                    <Text style={Styles.accountValue}>
                        {userInfo?.role === 'provider'
                            ? 'Thợ / Huấn luyện viên'
                            : 'Khách hàng'}
                    </Text>
                </View>
            </View>

            {isBanned && (
                <View style={Styles.bannedCard}>
                    <Text style={Styles.bannedText}>
                        ⛔ Tài khoản đang bị hạn chế. Bạn không thể nhận yêu cầu dịch vụ mới.
                    </Text>
                </View>
            )}

            {userInfo?.role === 'provider' && !isBanned && (
                <View style={Styles.sectionCard}>
                    <Text style={Styles.sectionTitle}>
                        Trạng thái phục vụ
                    </Text>

                    <CustomPicker
                        style={Styles.statusPicker}
                        styleValue={Styles.statusPickerValue}
                        value={availability}
                        options={availabilityOptions}
                        onSelect={handleStatusChange}
                    />
                    <Text style={Styles.statusHint}>
                        Bạn có thể tự chuyển giữa Sẵn sàng và Tạm bận. Nếu đang có đơn
                        accepted hoặc in_progress, máy chủ sẽ từ chối thay đổi trạng thái.
                    </Text>
                </View>
            )}

            <View style={Styles.tabBar}>
                {userInfo?.role === 'provider' && renderTab(1, 'Bài viết')}
                {renderTab(2, 'Lịch đặt')}
                {userInfo?.role === 'provider' && renderTab(3, 'Dịch vụ')}
            </View>

            <View style={Styles.tabContent}>
                {activeTab === 1 && userInfo?.role === 'provider' && (
                    <View style={Styles.tabContentInner}>
                        <UserPostList navigation={navigation} />
                    </View>
                )}

                {activeTab === 2 && (
                    <View style={Styles.bookingsContainer}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate(
                                userInfo?.role === 'provider'
                                    ? 'ProviderBookings'
                                    : 'CustomerBookings'
                            )}
                            style={{
                                backgroundColor: '#007AFF',
                                padding: 13,
                                borderRadius: 8,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                                {userInfo?.role === 'provider'
                                    ? 'Quản lý yêu cầu dịch vụ'
                                    : 'Xem đơn dịch vụ của tôi'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                {activeTab === 3 && userInfo?.role === 'provider' && (
                    <View style={Styles.tabContentInner}>
                        <UserServiceListSmall navigation={navigation} isTab />
                    </View>
                )}
            </View>
        </SafeAreaContainer>
    );
}
