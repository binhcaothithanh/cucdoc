
import React, { useEffect, useState } from 'react';
import { View, Text, Alert, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import CustomPicker from '../../components/common/CustomPicker';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { styles as Styles } from './Style';
import { fetchServices } from '../../store/slices/profileSlice';
import { updateProviderStatus } from '../../store/slices/authSlice';
import UserServiceListSmall from './components/UserServiceListSmall';
import UserPostList from './components/UserPostList';
// import ProviderBookingsScreen from '../Booking/ProviderBookingsScreen';

export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    const services = useSelector((state) => state.profile.services || []);

    const [availability, setAvailability] = useState(
        userInfo?.status || 'active'
    );
    const [activeTab, setActiveTab] = useState(3);

    useEffect(() => {
        if (userInfo?.status) {
            setAvailability(userInfo.status);
        }
    }, [userInfo?.status]);

    useEffect(() => {
        if (userInfo?.role === 'provider' && userInfo?.id && services.length === 0) {
            dispatch(fetchServices(userInfo.id));
        }
    }, [dispatch, userInfo?.id, userInfo?.role, services.length]);

    const isBanned = userInfo?.status === 'ban';
    const isBusy = userInfo?.status === 'busy';

    const availabilityOptions = [
        { label: '🟢 Hoạt động (Sẵn sàng nhận lịch)', value: 'active' },
        { label: '🔴 Ngoại tuyến (Tạm nghỉ)', value: 'offline' },
    ];

    const handleStatusChange = async (newStatus) => {
        if (isBanned) {
            Alert.alert(
                'Thông báo',
                'Tài khoản của bạn đang bị cấm bởi quản trị viên.'
            );
            return;
        }

        if (isBusy) {
            Alert.alert(
                'Thông báo',
                'Bạn đang có lịch dịch vụ cần xử lý. Hệ thống tự khóa trạng thái này.'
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

    return (
        <SafeAreaContainer style={Styles.safeAreaContainer}>
            {/* <ScrollView
        style={Styles.screenScroll}
        contentContainerStyle={Styles.profileContent}
        showsVerticalScrollIndicator={false}
      > */}


            <View style={Styles.sectionCard}>
                <Text style={Styles.sectionTitle}>Thông tin tài khoản</Text>

                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>Số điện thoại</Text>
                    <Text style={Styles.accountValue}>
                        {userInfo?.phone || 'Chưa cập nhật'}
                    </Text>
                </View>

                <View style={Styles.accountRow}>
                    <Text style={Styles.accountLabel}>Mã tài khoản</Text>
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
                        ⛔ Tài khoản đã bị khóa. Bạn không thể nhận lịch dịch vụ mới.
                    </Text>
                </View>
            )}

            {userInfo?.role === 'provider' && !isBanned && (
                <View style={Styles.sectionCard}>
                    <Text style={Styles.sectionTitle}>
                        Trạng thái phục vụ
                    </Text>

                    {isBusy ? (
                        <View style={Styles.busyCard}>
                            <Text style={Styles.busyTitle}>
                                🟡 Đang bận
                            </Text>
                            <Text style={Styles.busyDescription}>
                                Hệ thống tự động khóa trạng thái vì bạn đang có lịch dịch vụ
                                cần xử lý. Trạng thái sẽ được mở lại theo quy tắc của hệ thống.
                            </Text>
                        </View>
                    ) : (
                        <>
                            <CustomPicker
                                style={Styles.statusPicker}
                                styleValue={Styles.statusPickerValue}
                                //   label="Chọn trạng thái"
                                value={availability}
                                options={availabilityOptions}
                                onSelect={handleStatusChange}
                            />
                            <Text style={Styles.statusHint}>
                                Hoạt động: sẵn sàng nhận lịch. Ngoại tuyến: tạm ngưng nhận lịch.
                            </Text>
                        </>
                    )}
                </View>
            )}

            <View style={Styles.tabBar}>
                {renderTab(1, 'Bài viết')}
                {renderTab(2, 'Lịch đặt')}
                {renderTab(3, 'Dịch vụ')}
            </View>

            <View style={Styles.tabContent}>
                {activeTab === 1 && (
                    <View style={Styles.tabContentInner}>
                        <UserPostList navigation={navigation} />
                    </View>
                )}

                {activeTab === 2 && (
                    <View style={Styles.bookingsContainer}>
                        {/* <ProviderBookingsScreen navigation={navigation} /> */}
                    </View>
                )}

                {activeTab === 3 && (
                    <View style={Styles.tabContentInner}>
                        <UserServiceListSmall navigation={navigation} isTab />
                    </View>
                )}
            </View>
        </SafeAreaContainer>
    );
}
