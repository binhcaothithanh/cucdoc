import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import LoginScreen from '../screens/Authentication/LoginScreen';
import RegisterScreen from '../screens/Authentication/RegisterScreen';
import BottomTabNavigator from './BottomTabNavigator'; 

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
    const token = useSelector((state) => state.auth.token);
    const userInfo = useSelector((state) => state.auth.userInfo);
    const isBanned = userInfo?.status === 'ban';

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {token == null || isBanned ? (
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                ) : (
                    // Chỉ gọi duy nhất BottomTabNavigator chứa toàn bộ cấu trúc bên trong
                    <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}