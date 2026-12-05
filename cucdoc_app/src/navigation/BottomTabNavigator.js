// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { Landmark, Bell, LoaderPinwheel, User, DollarSign } from 'lucide-react-native';

// // Import các màn hình chính
// import HomeScreen from '../screens/Home/HomeScreen';
// import WallScreen from '../screens/Wall/WallScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';

// // Import tất cả các màn hình chức năng phụ trợ
// import PublicProfileScreen from '../screens/Profile/PublicProfileScreen';
// import ProviderBookings from '../screens/Booking/ProviderBookingsScreen';
// import CustomerBookings from '../screens/Booking/CustomerBookingsScreen';
// import AddService from '../screens/Profile/AddServiceScreen';
// import EditService from '../screens/Profile/EditServiceScreen';
// import ProviderBookingDetailScreen from '../screens/Booking/ProviderBookingDetailScreen';
// import CustomerBookingDetailScreen from '../screens/Booking/CustomerBookingDetailScreen';
// import ServiceDetail from '../screens/Wall/components/ServiceDetailScreen';
// import PostDetail from '../screens/Wall/components/PostDetailScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import UserServiceList from '../components/zones/userServiceList/UserServiceList';

// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator();

// // Stack dùng chung cho cả HomeTab và ProfileTab để không bị thiếu route khi điều hướng
// function createMainStack(initialRouteName = 'HomeScreen') {
//     return function MainStack() {
//         return (
//             <Stack.Navigator
//                 initialRouteName={initialRouteName}
//                 screenOptions={{ headerShown: false }}
//             >
//                 <Stack.Screen name="HomeScreen" component={HomeScreen} />
//                 <Stack.Screen name="Profile" component={ProfileScreen} />
//                 <Stack.Screen name="PublicProfile" component={PublicProfileScreen} />
//                 <Stack.Screen name="ProviderBookings" component={ProviderBookings} />
//                 <Stack.Screen name="CustomerBookings" component={CustomerBookings} />
//                 <Stack.Screen name="UserServiceList" component={UserServiceList} />
//                 <Stack.Screen name="AddService" component={AddService} />
//                 <Stack.Screen name="EditService" component={EditService} />
//                 <Stack.Screen name="ProviderBookingDetail" component={ProviderBookingDetailScreen} />
//                 <Stack.Screen name="CustomerBookingDetail" component={CustomerBookingDetailScreen} />
//                 <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
//                 <Stack.Screen name="PostDetail" component={PostDetail} />
//                 <Stack.Screen name="BookingScreen" component={BookingScreen} />
//             </Stack.Navigator>
//         );
//     };
// }

// const HomeStackNavigator = createMainStack('HomeScreen');
// const ProfileStackNavigator = createMainStack('Profile');

// function WallStackNavigator() {
//     return (
//         <Stack.Navigator screenOptions={{ headerShown: false }}>
//             <Stack.Screen name="WallScreen" component={WallScreen} />
//             <Stack.Screen name="PostDetail" component={PostDetail} />
//             <Stack.Screen name="PublicProfile" component={PublicProfileScreen} />
//             <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
//             <Stack.Screen name="BookingScreen" component={BookingScreen} />
//         </Stack.Navigator>
//     );
// }

// export default function BottomTabNavigator() {
//     return (
//         <Tab.Navigator
//             screenOptions={({ route }) => ({
//                 headerShown: false,
//                 tabBarStyle: {
//                     backgroundColor: '#ffffff',
//                     borderTopWidth: 1,
//                     borderTopColor: '#eaeaea',
//                     height: 60,
//                     paddingBottom: 8,
//                 },
//                 tabBarActiveTintColor: '#e63946',
//                 tabBarInactiveTintColor: '#888888',
//                 tabBarIcon: ({ color, size }) => {
//                     if (route.name === 'HomeTab') {
//                         return <Landmark color={color} size={size} />;
//                     } else if (route.name === 'Notifications') {
//                         return <Bell color={color} size={size} />;
//                     } else if (route.name === 'Wall') {
//                         return <LoaderPinwheel color={color} size={size} />;
//                     } else if (route.name === 'ProfileTab') {
//                         return <User color={color} size={size} />;
//                     } else if (route.name === 'Wallet') {
//                         return <DollarSign color={color} size={size} />;
//                     }
//                 },
//             })}
//         >
//             <Tab.Screen
//                 name="HomeTab"
//                 component={HomeStackNavigator}
//                 options={{ title: 'Home' }}
//                 listeners={({ navigation }) => ({
//                     tabPress: (e) => {
//                         e.preventDefault();
//                         navigation.navigate('HomeTab', { screen: 'HomeScreen' });
//                     },
//                 })}
//             />
//             <Tab.Screen
//                 name="Notifications"
//                 component={WallStackNavigator}
//                 options={{ title: 'Thông báo' }}
//             />
//             <Tab.Screen
//                 name="Wall"
//                 component={WallStackNavigator}
//                 options={{ title: 'Wall' }}
//                 listeners={({ navigation }) => ({
//                     tabPress: (e) => {
//                         e.preventDefault();
//                         navigation.navigate('Wall', { screen: 'WallScreen' });
//                     },
//                 })}
//             />
//             <Tab.Screen
//                 name="ProfileTab"
//                 component={ProfileStackNavigator}
//                 options={{ title: 'Profile' }}
//             />
//             <Tab.Screen
//                 name="Wallet"
//                 component={WallStackNavigator}
//                 options={{ title: 'Ví' }}
//             />
//         </Tab.Navigator>
//     );
// }

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Landmark, Bell, LoaderPinwheel, User, DollarSign } from 'lucide-react-native';

// Import các màn hình chính
import HomeScreen from '../screens/Home/HomeScreen';
import WallScreen from '../screens/Wall/WallScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

// Import tất cả các màn hình chức năng phụ trợ
import PublicProfileScreen from '../screens/Profile/PublicProfileScreen';
import ProviderBookings from '../screens/Booking/ProviderBookingsScreen';
import CustomerBookings from '../screens/Booking/CustomerBookingsScreen';
import AddService from '../screens/Profile/AddServiceScreen';
import EditService from '../screens/Profile/EditServiceScreen';
import ProviderBookingDetailScreen from '../screens/Booking/ProviderBookingDetailScreen';
import CustomerBookingDetailScreen from '../screens/Booking/CustomerBookingDetailScreen';
import ServiceDetail from '../screens/Wall/components/ServiceDetailScreen';
import PostDetail from '../screens/Wall/components/PostDetailScreen';
import BookingScreen from '../screens/Booking/BookingScreen';
import UserServiceList from '../components/zones/userServiceList/UserServiceList';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack dùng chung cho cả HomeTab và ProfileTab để không bị thiếu route khi điều hướng
function createMainStack(initialRouteName = 'HomeScreen') {
    return function MainStack() {
        return (
            <Stack.Navigator
                initialRouteName={initialRouteName}
                screenOptions={{ headerShown: false }}
            >
                <Stack.Screen name="HomeScreen" component={HomeScreen} />
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen name="PublicProfile" component={PublicProfileScreen} />
                <Stack.Screen name="ProviderBookings" component={ProviderBookings} />
                <Stack.Screen name="CustomerBookings" component={CustomerBookings} />
                <Stack.Screen name="UserServiceList" component={UserServiceList} />
                <Stack.Screen name="AddService" component={AddService} />
                <Stack.Screen name="EditService" component={EditService} />
                <Stack.Screen name="ProviderBookingDetail" component={ProviderBookingDetailScreen} />
                <Stack.Screen name="CustomerBookingDetail" component={CustomerBookingDetailScreen} />
                <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
                <Stack.Screen name="PostDetail" component={PostDetail} />
                <Stack.Screen name="BookingScreen" component={BookingScreen} />
            </Stack.Navigator>
        );
    };
}

const HomeStackNavigator = createMainStack('HomeScreen');
const ProfileStackNavigator = createMainStack('Profile');

function WallStackNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="WallScreen" component={WallScreen} />
            <Stack.Screen name="PostDetail" component={PostDetail} />
            <Stack.Screen name="PublicProfile" component={PublicProfileScreen} />
            <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
            <Stack.Screen name="BookingScreen" component={BookingScreen} />
        </Stack.Navigator>
    );
}

export default function BottomTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 1,
                    borderTopColor: '#eaeaea',
                    height: 60,
                    paddingBottom: 8,
                },
                tabBarActiveTintColor: '#e63946',
                tabBarInactiveTintColor: '#888888',
                tabBarIcon: ({ color, size }) => {
                    if (route.name === 'HomeTab') {
                        return <Landmark color={color} size={size} />;
                    } else if (route.name === 'Notifications') {
                        return <Bell color={color} size={size} />;
                    } else if (route.name === 'Wall') {
                        return <LoaderPinwheel color={color} size={size} />;
                    } else if (route.name === 'ProfileTab') {
                        return <User color={color} size={size} />;
                    } else if (route.name === 'Wallet') {
                        return <DollarSign color={color} size={size} />;
                    }
                },
            })}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStackNavigator}
                options={{ title: 'Home' }}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.navigate('HomeTab', { screen: 'HomeScreen' });
                    },
                })}
            />
            <Tab.Screen
                name="Notifications"
                component={WallStackNavigator}
                options={{ title: 'Thông báo' }}
            />
            <Tab.Screen
                name="Wall"
                component={WallStackNavigator}
                options={{ title: 'Wall' }}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.navigate('Wall', { screen: 'WallScreen' });
                    },
                })}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileStackNavigator}
                options={{ title: 'Profile' }}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.navigate('ProfileTab', { screen: 'Profile' });
                    },
                })}
            />
            <Tab.Screen
                name="Wallet"
                component={WallStackNavigator}
                options={{ title: 'Ví' }}
            />
        </Tab.Navigator>
    );
}