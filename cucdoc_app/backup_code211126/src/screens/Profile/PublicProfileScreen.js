import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { fetchPublicProfile } from '../../store/slices/wallSlice';

export default function PublicProfileScreen({ route, navigation }) {
    // console.log('UserProfileScreen route.params:', route);
    const { userId } = route.params;
    const dispatch = useDispatch();
    
    // Lấy dữ liệu từ wallSlice
    const { selectedProfile, selectedServices, profileLoading } = useSelector((state) => state.wall);

    useEffect(() => {
        if (userId) {
            dispatch(fetchPublicProfile(userId));
        }
    }, [userId]);

    if (profileLoading) {
        return (
            <SafeAreaContainer style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#007AFF" />
            </SafeAreaContainer>
        );
    }

    // console.log('UserProfileScreen selectedProfile:', selectedProfile);

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <ScrollView style={{ padding: 16 }}>
                <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 15 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{selectedProfile?.full_name}</Text>
                    <Text style={{ color: '#666', marginTop: 4 }}>{selectedProfile?.bio}</Text>
                    <Text style={{ color: '#666', marginTop: 4 }}>Trạng thái: {selectedProfile?.status}</Text>
                </View>

                <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>Dịch vụ đang cung cấp</Text>
                    {selectedServices && selectedServices.length > 0 ? (
                        selectedServices.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                                onPress={() => navigation.navigate('BookingScreen', { service: item })}
                            >
                                <View style={{ flex: 1, marginRight: 10 }}>
                                    <Text style={{ fontWeight: 'bold', fontSize: 15 }}>{item.title}</Text>
                                    <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 2 }}>
                                        {Number(item.price).toLocaleString()} VNĐ
                                    </Text>
                                </View>
                                <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Đặt lịch &gt;</Text>
                            </TouchableOpacity>
                        ))
                    ) : (
                        <Text style={{ color: '#888', fontStyle: 'italic', textAlign: 'center', marginVertical: 10 }}>
                            Chưa có dịch vụ nào đang hoạt động.
                        </Text>
                    )}
                </View>
            </ScrollView>
        </SafeAreaContainer>
    );
}