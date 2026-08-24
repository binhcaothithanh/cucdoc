
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import CustomButton from '../../components/common/CustomButton';
import CustomPicker from '../../components/common/CustomPicker';
import { profileStyles } from './profileStyles';
import { fetchServices } from '../../store/slices/profileSlice';

export default function ProfileScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    
    // Lấy danh sách dịch vụ trực tiếp từ Redux State thay vì hardcode
    const { services } = useSelector((state) => state.profile);
    
    // User tự chỉnh trạng thái cá nhân (Active hoặc Offline). Trạng thái Busy do hệ thống tự gán.
    const [availability, setAvailability] = useState('active'); 

    // Chỉ gọi API lấy danh sách dịch vụ 1 lần duy nhất khi vào màn hình (nếu mảng services đang trống)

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

    return (
        <ScrollView style={profileStyles.container}>
            <Text style={profileStyles.headerTitle}>Trang Cá Nhân & Dịch Vụ</Text>

            {/* Thông tin tài khoản */}
            <View style={profileStyles.sectionCard}>
                <Text style={profileStyles.sectionTitle}>Thông tin tài khoản</Text>
                <Text>SĐT: {userInfo?.phone}</Text>
                <Text>Vai trò: {userInfo?.role === 'provider' ? 'Thợ / Huấn luyện viên' : 'Khách hàng'}</Text>
            </View>

            {/* Trạng thái khả dụng của User */}
            {userInfo?.role === 'provider' && (
                <View style={profileStyles.sectionCard}>
                    <Text style={profileStyles.sectionTitle}>Trạng thái phục vụ của bạn</Text>
                    <CustomPicker
                        label="Chọn trạng thái"
                        value={availability}
                        options={availabilityOptions}
                        onSelect={(val) => setAvailability(val)}
                    />
                    <Text style={{ fontSize: 12, color: '#666', fontStyle: 'italic' }}>
                        * Lưu ý: Trạng thái 'Đang bận (Busy)' sẽ được hệ thống tự động thiết lập khi bạn có lịch booking đang xử lý.
                    </Text>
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