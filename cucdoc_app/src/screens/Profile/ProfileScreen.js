import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import CustomPicker from '../../components/common/CustomPicker';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { profileStyles } from './profileStyles';
import { fetchServices } from '../../store/slices/profileSlice';
import { updateProviderStatus } from '../../store/slices/authSlice';
import UserService from './components/UserService';
import UserPost from './components/UserPost';
export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    const { services } = useSelector((state) => state.profile);

    const [availability, setAvailability] = useState(userInfo?.status || 'active');
    // State lưu tab hiện tại (mặc định tab 3 hoặc tuỳ chỉnh theo nhu cầu)
    const [activeTab, setActiveTab] = useState(3);

    useEffect(() => {
        if (userInfo?.status) {
            setAvailability(userInfo.status);
        }
    }, [userInfo?.status]);

    useEffect(() => {
        if (userInfo?.role === 'provider' && services.length === 0) {
            dispatch(fetchServices(userInfo.id));
        }
    }, [dispatch, userInfo]);

    const availabilityOptions = [
        { label: '🟢 Hoạt động (Sẵn sàng nhận lịch)', value: 'active' },
        { label: '🔴 Ngoại tuyến (Tạm nghỉ)', value: 'offline' }
    ];

    const handleStatusChange = async (newStatus) => {
        if (userInfo?.status === 'ban') {
            Alert.alert('Thông báo', 'Tài khoản của bạn đang bị cấm (Ban) bởi quản trị viên.');
            return;
        }
        if (userInfo?.status === 'busy') {
            Alert.alert('Thông báo', 'Bạn đang có lịch dịch vụ cần xử lý (Busy), hệ thống tự khóa trạng thái này.');
            return;
        }

        setAvailability(newStatus);
        await dispatch(updateProviderStatus({ status: newStatus }));
    };

    const isBanned = userInfo?.status === 'ban';
    const isBusy = userInfo?.status === 'busy';

    return (
        <SafeAreaContainer style={profileStyles.safeAreaContainer}>
            {/* <ScrollView 
        style={profileStyles.container}
        contentContainerStyle={{ paddingBottom: 80 }} // Ensures enough space to scroll all the way down
        showsVerticalScrollIndicator={false}
    > */}
            <View style={{ flex: 1, paddingHorizontal: 16 }}>
                <Text style={profileStyles.headerTitle}>Trang Cá Nhân & Dịch Vụ</Text>

                {/* Thông tin tài khoản */}
                <View style={profileStyles.sectionCard}>
                    <Text style={profileStyles.sectionTitle}>Thông tin tài khoản</Text>
                    <Text>SĐT: {userInfo?.phone}</Text>
                    <Text>Vai trò: {userInfo?.role === 'provider' ? 'Thợ / Huấn luyện viên' : 'Khách hàng'}</Text>
                </View>

                {/* Thông báo nếu tài khoản bị Ban */}
                {isBanned && (
                    <View style={[profileStyles.sectionCard, { backgroundColor: '#fce8e6' }]}>
                        <Text style={{ color: '#c5221f', fontWeight: 'bold' }}>⛔ Tài khoản của bạn đã bị Ban. Bạn không thể nhận lịch dịch vụ mới.</Text>
                    </View>
                )}

                {/* Trạng thái khả dụng của User */}
                {userInfo?.role === 'provider' && !isBanned && (
                    <View style={profileStyles.sectionCard}>
                        <Text style={profileStyles.sectionTitle}>Trạng thái phục vụ của bạn</Text>

                        {isBusy ? (
                            <View style={{ padding: 10, backgroundColor: '#fff3cd', borderRadius: 6, borderWidth: 1, borderColor: '#ffeeba' }}>
                                <Text style={{ color: '#856404', fontWeight: 'bold' }}>🟡 Trạng thái hiện tại: Đang bận (Busy)</Text>
                                <Text style={{ fontSize: 12, color: '#856404', marginTop: 4 }}>
                                    Hệ thống tự động khóa trạng thái này do bạn đang có lịch dịch vụ đang xử lý. Không thể thay đổi thủ công cho tới khi hoàn tất.
                                </Text>
                            </View>
                        ) : (
                            <>
                                <CustomPicker
                                    label="Chọn trạng thái"
                                    value={availability}
                                    options={availabilityOptions}
                                    onSelect={handleStatusChange}
                                />
                                <Text style={{ fontSize: 12, color: '#666', fontStyle: 'italic', marginTop: 6 }}>
                                    * Hoạt động: Sẵn sàng nhận order từ khách. Ngoại tuyến: Tạm ngưng nhận lịch.
                                </Text>
                            </>
                        )}
                    </View>
                )}

                {/* Thanh điều hướng 3 Tab */}
                <View style={profileStyles.tabBar}>
                    <TouchableOpacity
                        style={[profileStyles.tabItem, activeTab === 1 && profileStyles.activeTabItem]}
                        onPress={() => setActiveTab(1)}
                    >
                        <Text style={[profileStyles.tabText, activeTab === 1 && profileStyles.activeTabText]}>Post</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[profileStyles.tabItem, activeTab === 2 && profileStyles.activeTabItem]}
                        onPress={() => setActiveTab(2)}
                    >
                        <Text style={[profileStyles.tabText, activeTab === 2 && profileStyles.activeTabText]}>Tab 2</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[profileStyles.tabItem, activeTab === 3 && profileStyles.activeTabItem]}
                        onPress={() => setActiveTab(3)}
                    >
                        <Text style={[profileStyles.tabText, activeTab === 3 && profileStyles.activeTabText]}>Dịch vụ</Text>
                    </TouchableOpacity>
                </View>

                {/* Nội dung tương ứng theo Tab được chọn */}
                <View style={profileStyles.tabContent}>
                    {activeTab === 1 && (
                        <View >
                            <UserPost navigation={navigation} />
                        </View>
                    )}

                    {activeTab === 2 && (
                        <View style={profileStyles.emptyContainer}>
                            <Text style={profileStyles.emptyText}>Nội dung Tab 2 (Trống)</Text>
                        </View>
                    )}

                    {activeTab === 3 && (
                        <UserService navigation={navigation} />
                    )}
                </View>
            </View>
            {/* </ScrollView> */}
        </SafeAreaContainer>
    );
}
