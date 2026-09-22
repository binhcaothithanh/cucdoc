


import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { itemStyle } from './itemStyle';

export default function ItemPost({ item, navigation }) {
    console.log('Rendering ItemPost with item:', item);
    // Đưa hàm xử lý ảnh ra rõ ràng bên trong component
    const getSafeImageSource = () => {
        if (item && item.images) {
            const imageBaseUrl = process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL || 'https://mc.com';
            const imgUri = item.images.startsWith('http')
                ? item.images
                : `${imageBaseUrl}${item.images}`;
            return { uri: imgUri };
        }
        return { uri: 'http://vin.cucdoc.com/assets/images/service/service_noimage.png' };
    };

    return (
        <View style={itemStyle.card}>
            <View style={itemStyle.providerHeader}>
                <View style={itemStyle.avatarPlaceholder}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>ID</Text>
                </View>
                <View>
                    <Text style={itemStyle.providerName}>Thành viên #{item?.author_id}</Text>
                    <Text style={itemStyle.postTypeLabel}>⭐ Bài viết quảng bá dịch vụ</Text>
                </View>
            </View>

            {item?.images && (
                <Image 
                    source={getSafeImageSource()}
                    style={itemStyle.serviceImage}
                />
            )}

            <View style={itemStyle.serviceBody}>
                <Text style={itemStyle.serviceTitle}>{item?.title}</Text>
                {item?.price && <Text style={itemStyle.servicePrice}>{Number(item.price).toLocaleString()} VNĐ</Text>}
                <Text style={itemStyle.serviceDesc}>{item?.description}</Text>
            </View>

        </View>
    );
}