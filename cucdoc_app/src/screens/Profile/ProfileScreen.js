
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import CustomButton from '../../components/common/CustomButton';
import CustomPicker from '../../components/common/CustomPicker';
import { profileStyles } from './profileStyles';
import { fetchServices } from '../../store/slices/profileSlice';
import { updateProviderStatus } from '../../store/slices/authSlice';

export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);

    // Lấy danh sách dịch vụ trực tiếp từ Redux State thay vì hardcode
    const { services } = useSelector((state) => state.profile);

    // User tự chỉnh trạng thái cá nhân (Active hoặc Offline). Trạng thái Busy do hệ thống tự gán.
    // Đồng bộ trạng thái ban đầu từ userInfo của Redux
    console.log('ProfileScreen: userInfo.status:', userInfo);
    const [availability, setAvailability] = useState(userInfo?.status || 'active');
    // Chỉ gọi API lấy danh sách dịch vụ 1 lần duy nhất khi vào màn hình (nếu mảng services đang trống)

    useEffect(() => {
        if (userInfo?.status) {
            setAvailability(userInfo.status);
        }
    }, [userInfo?.status]);

    useEffect(() => {
        console.log('ProfileScreen useEffect: userInfo:', userInfo, 'services:', services);
        if (userInfo?.role === 'provider' && services.length === 0) {
            dispatch(fetchServices(userInfo.id));
        }
    }, [dispatch, userInfo]);

    const availabilityOptions = [
        { label: '🟢 Hoạt động (Sẵn sàng nhận lịch)', value: 'active' },
        { label: '🔴 Ngoại tuyến (Tạm nghỉ)', value: 'offline' }
    ];

    // Xử lý khi user chọn thay đổi trạng thái active/offline thủ công
    const handleStatusChange = async (newStatus) => {
        // Kiểm tra nếu đang bị ban hoặc busy thì chặn không cho đổi
        if (userInfo?.status === 'ban') {
            Alert.alert('Thông báo', 'Tài khoản của bạn đang bị cấm (Ban) bởi quản trị viên.');
            return;
        }
        if (userInfo?.status === 'busy') {
            Alert.alert('Thông báo', 'Bạn đang có lịch dịch vụ cần xử lý (Busy), hệ thống tự khóa trạng thái này.');
            return;
        }

        setAvailability(newStatus);

        // TODO: Gọi API cập nhật trạng thái lên server tại đây
        const res = await dispatch(updateProviderStatus({ status: newStatus }));
        // if (!res.success) { setAvailability(userInfo.status); // rollback nếu lỗi }
    };

    const isBanned = userInfo?.status === 'ban';
    const isBusy = userInfo?.status === 'busy';

    return (
        <ScrollView style={profileStyles.container}>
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

            {/* Quản lý danh sách Dịch vụ (Dành cho Provider) */}
            {userInfo?.role === 'provider' && (
                <View style={profileStyles.sectionCard}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <Text style={profileStyles.sectionTitle}>Dịch vụ của tôi</Text>
                        <CustomButton
                            title="+ Thêm dịch vụ"
                            onPress={() => navigation.navigate('ServiceDetail', { service: null })}
                        />
                    </View>

                    {/* {services && services.length > 0 ? (
                        services.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={profileStyles.serviceItem}
                                onPress={() => navigation.navigate('ServiceDetail', { service: item })}
                            >
                                <View>
                                    <Text style={profileStyles.serviceTitle}>{item.title}</Text>
                                    <Text style={profileStyles.servicePrice}>{Number(item.price).toLocaleString()} VNĐ</Text>
                                    <Text style={{ fontSize: 11, color: item.status === 'active' ? 'green' : (item.status === 'locked' ? 'red' : 'gray') }}>
                                        Trạng thái: [{item.status ? item.status.toUpperCase() : 'DISABLED'}]
                                    </Text>
                                </View>
                                <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Sửa &gt;</Text>
                            </TouchableOpacity>
                        ))
                    ) : (
                        <Text style={{ textAlign: 'center', color: '#888', fontStyle: 'italic', marginVertical: 15 }}>
                            Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
                        </Text>
                    )} */}

                    {services && services.length > 0 ? (
                        services.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={profileStyles.serviceItem}
                                onPress={() => navigation.navigate('ServiceDetail', { service: item })}
                            >
                                <View>
                                    <Text style={profileStyles.serviceTitle}>{item.title}</Text>
                                    <Text style={profileStyles.servicePrice}>{Number(item.price).toLocaleString()} VNĐ</Text>
                                    <Text style={{ fontSize: 11, color: item.status === 'active' ? 'green' : (item.status === 'locked' ? 'red' : 'gray') }}>
                                        Trạng thái: [{item.status ? item.status.toUpperCase() : 'DISABLED'}]
                                    </Text>
                                </View>
                                <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Sửa &gt;</Text>
                            </TouchableOpacity>
                        ))
                    ) : (
                        <Text style={{ textAlign: 'center', color: '#888', fontStyle: 'italic', marginVertical: 15 }}>
                            Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
                        </Text>
                    )}
                </View>
            )}
        </ScrollView>
    );
}