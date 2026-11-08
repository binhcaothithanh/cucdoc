import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import AppImage from '../../../common/AppImage';
import { styles as Styles } from '../Style';

const DEFAULT_SERVICE_IMAGE =
    'http://vin.cucdoc.com/assets/images/service/service_noimage.png';

export default function ItemService({ item, navigation }) {
    console.log('ItemService - item:', item);
    return (
        <View style={Styles.serviceCard}>
            <AppImage
                imagePath={item.images}
                type="service"
                style={Styles.serviceImage}
            />
            <View style={Styles.serviceBody}>
                <Text style={Styles.serviceTitle}>
                    {item?.title}
                </Text>
                <Text style={Styles.servicePrice}>
                    {Number(item?.price || 0).toLocaleString('vi-VN')} đ
                </Text>

                {item?.description ? (
                    <Text style={Styles.serviceDesc} numberOfLines={2}>
                        {item.description}
                    </Text>
                ) : null}
            </View>
            <TouchableOpacity
                style={Styles.bookButton}
                onPress={() =>
                    navigation.navigate('EditService', { service: item })
                }
            >
                <Text style={Styles.bookButtonText}>
                    Chỉnh sửa / Chi tiết
                </Text>
            </TouchableOpacity>
        </View>
    );
}