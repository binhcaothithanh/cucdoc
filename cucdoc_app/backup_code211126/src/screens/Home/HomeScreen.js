
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import {
    Briefcase,
    Building2,
    Handshake,
    PlaySquare,
    Megaphone,
    Heart,
} from 'lucide-react-native';

import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { styles as Styles } from './Style';

export default function HomeScreen({ navigation }) {
    const [badges, setBadges] = useState({
        orders: 8,
        service: 0,
        support: 1,
        booking: 1,
        ads: 0,
        favourite: 0,
    });

    const handlePressMenu = (key, screenName) => {
        setBadges((prev) => ({
            ...prev,
            [key]: 0,
        }));

        if (screenName) {
            navigation.navigate(screenName);
        }
    };

    return (
        <SafeAreaContainer style={Styles.container}>
            <ScrollView
                contentContainerStyle={Styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
                <View style={Styles.headerContainer}>
                    <View style={Styles.headerInfo}>
                        <Text style={Styles.brandTitle}>
                            BungBang
                        </Text>

                        <View style={Styles.welcomeBubble}>
                            <Text style={Styles.welcomeText}>
                                Welcome back Jenny, Your Total:{' '}
                                <Text style={Styles.welcomeAmount}>
                                    27.800$
                                </Text>
                            </Text>
                        </View>

                        <Text style={Styles.statsText}>
                            250 Services you did success this month ⭐⭐⭐⭐⭐
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={Styles.avatarContainer}
                        onPress={() => navigation.navigate('Profile')}
                        activeOpacity={0.8}
                    >
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
                            }}
                            style={Styles.avatar}
                            contentFit="cover"
                            cachePolicy="memory-disk"
                        />

                        <View style={Styles.onlineDot} />
                    </TouchableOpacity>
                </View>

                {/* REVENUE CARD */}
                <View style={Styles.revenueCard}>
                    <View style={Styles.revenueColumn}>
                        <Text style={Styles.revenueLabel}>
                            Total get for Today
                        </Text>

                        <Text style={Styles.revenueValue}>
                            1.500$
                        </Text>
                    </View>

                    <View style={Styles.revenueDivider} />

                    <View style={Styles.revenueColumn}>
                        <Text style={Styles.revenueLabel}>
                            Yesterday
                        </Text>

                        <Text style={Styles.revenueValueYesterday}>
                            500$
                        </Text>
                    </View>
                </View>

                {/* MAIN MENU */}
                <View style={Styles.gridContainer}>
                    {/* Orders */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() =>
                            handlePressMenu('orders', 'ProviderBookings')
                        }
                        activeOpacity={0.8}
                    >
                        <Briefcase color="#555555" size={32} />

                        <Text style={Styles.menuText}>
                            Orders
                        </Text>

                        {badges.orders > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.orders}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Service */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() =>
                            handlePressMenu('service', 'UserServiceList')
                        }
                        activeOpacity={0.8}
                    >
                        <Building2 color="#555555" size={32} />

                        <Text style={Styles.menuText}>
                            Service
                        </Text>

                        {badges.service > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.service}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Support */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() => handlePressMenu('support', null)}
                        activeOpacity={0.8}
                    >
                        <Handshake color="#555555" size={32} />

                        <Text style={Styles.menuText}>
                            Support
                        </Text>

                        {badges.support > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.support}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Discover */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() =>
                            handlePressMenu('booking', 'CustomerBookings')
                        }
                        activeOpacity={0.8}
                    >
                        <PlaySquare color="#E63946" size={32} />

                        <Text style={Styles.discoverText}>
                            Discover
                        </Text>

                        {badges.booking > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.booking}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Ads */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() => handlePressMenu('ads', null)}
                        activeOpacity={0.8}
                    >
                        <Megaphone color="#555555" size={32} />

                        <Text style={Styles.menuText}>
                            Ads
                        </Text>

                        {badges.ads > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.ads}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Favourite */}
                    <TouchableOpacity
                        style={Styles.menuItem}
                        onPress={() => handlePressMenu('favourite', null)}
                        activeOpacity={0.8}
                    >
                        <Heart color="#555555" size={32} />

                        <Text style={Styles.menuText}>
                            Favourite
                        </Text>

                        {badges.favourite > 0 && (
                            <View style={Styles.badge}>
                                <Text style={Styles.badgeText}>
                                    {badges.favourite}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                {/* NEWS */}
                <Text style={Styles.sectionTitle}>
                    What news
                </Text>

                <View style={Styles.newsRow}>
                    <View style={Styles.newsCard}>
                        <Text style={Styles.newsText}>
                            Reward for best seller this week is{' '}
                            <Text style={Styles.newsAmount}>
                                5.000$
                            </Text>
                        </Text>
                    </View>

                    <View style={Styles.newsCard}>
                        <Text style={Styles.newsText}>
                            What make your service alway{' '}
                            <Text style={Styles.newsAmount}>
                                ON TOP
                            </Text>
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaContainer>
    );
}
