
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import CustomButton from '../../../components/common/CustomButton';
import CustomPicker from '../../../components/common/CustomPicker';
import SafeAreaContainer from '../../../components/common/SafeAreaContainer'; // Import component chuẩn
import { Styles } from './Style';
// import { fetchServices } from '../../../store/slices/profileSlice';
// import { updateProviderStatus } from '../../../store/slices/authSlice';
import ItemService from './itemService/ItemService';
export default function UserService({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);

    // Lấy danh sách dịch vụ trực tiếp từ Redux State thay vì hardcode
    const { services } = useSelector((state) => state.profile);

    const isBanned = userInfo?.status === 'ban';
    const isBusy = userInfo?.status === 'busy';

    return (
        <View
            contentContainerStyle={{
                paddingBottom: 450, // Đảm bảo có khoảng trống để cuộn xuống hết
            }} >

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                {/* <Text style={Styles.sectionTitle}>Dịch vụ của tôi</Text> */}
                <CustomButton
                    title="+ Thêm dịch vụ"
                    onPress={() => navigation.navigate('ServiceDetail', { service: null })}
                />
            </View>

            {
                services && services.length > 0 ? (
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 600 }} // Đảm bảo có khoảng trống để cuộn xuống hết
                    >
                        {
                            services.map((item) => (
                                <ItemService key={item.id} item={item} navigation={navigation} />
                            ))
                        }
                    </ScrollView>
                ) : (
                    <Text style={{ textAlign: 'center', color: '#888', fontStyle: 'italic', marginVertical: 15 }}>
                        Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
                    </Text>
                )
            }
        </View >


    );
}