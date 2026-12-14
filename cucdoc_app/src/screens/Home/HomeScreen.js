import React, { useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import {
    Briefcase,
    Building2,
    Handshake,
    Compass,
    User,
    Megaphone,
    Heart,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';

import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { styles as Styles } from './Style';
import { fetchProfile } from '../../store/slices/profileSlice';

export default function HomeScreen({ navigation }) {
    const dispatch = useDispatch();
    const userInfo = useSelector((state) => state.auth.userInfo);
    const profileInfo = useSelector((state) => state.profile.profileInfo);

    useEffect(() => {
        dispatch(fetchProfile());
    }, [dispatch]);

    const isProvider = userInfo?.role === 'provider';
    const displayName =
        profileInfo?.full_name ||
        userInfo?.phone ||
        'bạn';

    const openWall = () => navigation.navigate('Wall');

    const showUnavailable = (feature) => {
        Alert.alert(
            'Chưa khả dụng',
            `${feature} chưa có API trong phạm vi hiện tại.`
        );
    };

    const menuItem = (key, label, Icon, onPress, accent = false) => (
        <TouchableOpacity
            key={key}
            style={Styles.menuItem}
            onPress={onPress}
            activeOpacity={0.8}
        // onLayout={({ nativeEvent }) => {
        //     console.log(
        //         `MENU ITEM ${key}:`,
        //         nativeEvent.layout
        //     );
        // }}
        >
            <Icon color={accent ? '#E63946' : '#555555'} size={30} />
            <Text style={accent ? Styles.discoverText : Styles.menuText}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaContainer style={Styles.container}>
            <ScrollView
                contentContainerStyle={Styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={Styles.headerContainer}>
                    <View style={Styles.headerInfo}>
                        <Text style={Styles.brandTitle}>VIN.JOB</Text>
                        <View style={Styles.welcomeBubble}>
                            <Text style={Styles.welcomeText}>
                                Xin chào,{' '}
                                <Text style={Styles.welcomeAmount}>
                                    {displayName}
                                </Text>
                            </Text>
                        </View>
                        <Text style={Styles.statsText}>
                            {isProvider
                                ? 'Quản lý dịch vụ và các yêu cầu bạn nhận được.'
                                : 'Khám phá dịch vụ và gửi yêu cầu tới Provider.'}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={Styles.avatarContainer}
                        onPress={() => navigation.navigate('ProfileTab', { screen: 'Profile' })}
                        activeOpacity={0.8}
                    >
                        <User color="#555" size={30} />
                    </TouchableOpacity>
                </View>

                <View style={{
                    backgroundColor: '#fff',
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 18,
                }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#222' }}>
                        {isProvider ? 'Khu vực Provider' : 'Khu vực Customer'}
                    </Text>
                    <Text style={{ color: '#667085', marginTop: 6, lineHeight: 20 }}>
                        {isProvider
                            ? 'Cập nhật trạng thái sẵn sàng, quản lý dịch vụ và xử lý Booking theo từng bước.'
                            : 'Tìm dịch vụ phù hợp, gửi yêu cầu và theo dõi thanh toán trong hồ sơ của bạn.'}
                    </Text>
                </View>

                <View style={Styles.gridContainer}>

                    {menuItem(
                        'orders',
                        'Đơn dịch vụ',
                        Briefcase,
                        () => navigation.navigate(
                            isProvider ? 'ProviderBookings' : 'CustomerBookings'
                        )
                    )}
                    {isProvider
                        ? menuItem(
                            'services',
                            'Dịch vụ của tôi',
                            Building2,
                            () => navigation.navigate('UserServiceList')
                        )
                        : menuItem(
                            'discover',
                            'Khám phá',
                            Compass,
                            openWall,
                            true
                        )}
                    {menuItem(
                        'wall',
                        'Bảng tin',
                        Handshake,
                        openWall,
                        true,
                    )}
                    {menuItem(
                        'profile',
                        'Hồ sơ',
                        User,
                        () => navigation.navigate('ProfileTab', { screen: 'Profile' }),
                        true,
                    )}

                    {menuItem(
                        'support',
                        'Hỗ trợ',
                        Handshake,
                        () => showUnavailable('Hỗ trợ'),
                        true
                    )}

                    {menuItem(
                        'ads',
                        'Quảng cáo',
                        Megaphone,
                        () => showUnavailable('Quảng cáo'),
                        false
                    )}

                    {menuItem(
                        'favourite',
                        'Yêu thích',
                        Heart,
                        () => showUnavailable('Danh sách yêu thích'),
                        true,
                    )}
                </View>
                <View>
                    <Text style={Styles.sectionTitle}>Tin tức</Text>
                    <View style={Styles.newsCard}>
                        <Text style={Styles.newsText}>
                            Mỗi người đều có thể cung cấp một dịch vụ hữu ích và tạo ra cơ hội việc làm.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaContainer>
    );
}
