import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { itemStyle } from './itemStyle';

export default function ItemService({ item, navigation }) {
    return (
        <View>
            <TouchableOpacity
                key={item.id}
                style={itemStyle.serviceItem}
                onPress={() => navigation.navigate('ServiceDetail', { service: item })}
            >
                <View>
                    <Text style={itemStyle.serviceTitle}>{item.title}</Text>
                    <Text style={itemStyle.servicePrice}>{Number(item.price).toLocaleString()} VNĐ</Text>
                    <Text style={{ fontSize: 11, color: item.status === 'active' ? 'green' : (item.status === 'locked' ? 'red' : 'gray') }}>
                        Trạng thái: [{item.status ? item.status.toUpperCase() : 'DISABLED'}]
                    </Text>
                </View>
                <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Sửa &gt;</Text>
            </TouchableOpacity>
        </View>
    );
}