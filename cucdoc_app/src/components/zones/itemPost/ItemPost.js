import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import AppImage from '../../common/AppImage';

export default function ItemPost({ item, navigation }) {
    const userInfo = useSelector((state) => state.auth.userInfo);
    if (!item) return null;

    const isOwner = String(userInfo?.id || '') === String(item.author_id || '');
    const isService = item.feed_type === 'service';

    const openAuthorProfile = () => {
        if (!item.author_id) return;
        navigation.navigate('PublicProfile', {
            userId: item.author_id,
        });
    };

    const openDetail = () => {
        if (isService) {
            const serviceId = item.service_id || item.id;
            if (!serviceId) return;
            navigation.navigate('ServiceDetail', { serviceId });
            return;
        }

        navigation.navigate('PostDetail', { post: item });
    };

    return (
        <View style={{
            backgroundColor: '#fff',
            padding: 15,
            marginVertical: 5,
            marginBottom: 10,
            borderRadius: 8,
        }}>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                <TouchableOpacity onPress={openAuthorProfile}>
                    <Text style={{ fontWeight: 'bold', fontSize: 15, color: '#007AFF' }}>
                        {item.author_name || 'Provider'}
                        {isOwner ? ' (Bạn)' : ''}
                    </Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 11, color: '#888' }}>
                    {item.created_at || ''}
                </Text>
            </View>

            <TouchableOpacity onPress={openDetail} style={{ marginTop: 10 }}>
                <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: 6,
                }}>
                    {item.title || item.service_title || ''}
                </Text>

                {!!item.content && (
                    <Text style={{ color: '#444', marginBottom: 10 }}>
                        {item.content}
                    </Text>
                )}

                <AppImage
                    imagePath={item.image}
                    type={isService ? 'service' : 'news'}
                    style={{
                        width: '100%',
                        height: 180,
                        borderRadius: 6,
                        marginTop: 4,
                    }}
                />
            </TouchableOpacity>

            {isService && (
                <Text style={{ color: '#e63946', fontWeight: 'bold', marginTop: 8 }}>
                    {Number(item.service_price || item.price || 0).toLocaleString('vi-VN')} VNĐ
                </Text>
            )}
        </View>
    );
}
