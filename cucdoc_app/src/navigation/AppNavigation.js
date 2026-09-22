import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import LoginScreen from '../screens/Authentication/LoginScreen';
import RegisterScreen from '../screens/Authentication/RegisterScreen';
import HomeScreen from '../screens/Home/HomeScreen';

import ProfileScreen from '../screens/Profile/ProfileScreen';
import wallScreen from '../screens/Wall/WallScreen';
import ServiceDetailScreen from '../screens/Profile/ServiceDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
    const token = useSelector((state) => state.auth.token);
    const userInfo = useSelector((state) => state.auth.userInfo);

    // Kiểm tra nếu user bị Ban từ backend
    const isBanned = userInfo?.status === 'ban';
    // console.log('isBanned:', isBanned);
    // console.log('token:', token);
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {token == null || isBanned ? (                    // Chưa đăng nhập: Hiển thị luồng Auth
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                ) : (
                    // Đã đăng nhập: Hiển thị luồng chính
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="Profile" component={ProfileScreen} />
                        <Stack.Screen name="Wall" component={wallScreen} />
                        <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}