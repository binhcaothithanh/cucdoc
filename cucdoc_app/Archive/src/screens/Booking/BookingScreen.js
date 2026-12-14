import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { useDispatch } from 'react-redux';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { createBooking } from '../../store/slices/wallSlice';

export default function BookingScreen({ route, navigation }) {
    const { service } = route.params || {};
    const dispatch = useDispatch();
    const [note, setNote] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirmBooking = async () => {
        if (!service?.id) {
            Alert.alert('Lỗi', 'Không xác định được dịch vụ cần đặt.');
            return;
        }

        setIsLoading(true);

        try {
            const result = await dispatch(createBooking({
                service_id: service.id,
                note: note.trim(),
            }));

            if (createBooking.fulfilled.match(result)) {
                const busyWarning = Boolean(result.payload?.provider_busy_warning);
                Alert.alert(
                    'Đã gửi yêu cầu',
                    busyWarning
                        ? 'Provider hiện đang bận. Yêu cầu của bạn vẫn được gửi và sẽ chờ Provider xem xét khi sẵn sàng.'
                        : 'Yêu cầu đặt dịch vụ đã được gửi tới Provider.',
                    [{
                        text: 'OK',
                        onPress: () => navigation.navigate('ProfileTab', {
                            screen: 'CustomerBookings',
                        }),
                    }]
                );
            } else {
                Alert.alert('Không thể đặt dịch vụ', result.payload || 'Vui lòng thử lại.');
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể gửi yêu cầu đặt dịch vụ.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <ScrollView
                contentContainerStyle={{ padding: 16, paddingBottom: 30 }}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 15 }}>
                    Gửi yêu cầu dịch vụ
                </Text>

                <View style={{
                    backgroundColor: '#fff',
                    padding: 15,
                    borderRadius: 8,
                    marginBottom: 18,
                }}>
                    <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#007AFF' }}>
                        {service?.title || 'Dịch vụ'}
                    </Text>
                    <Text style={{ fontSize: 16, color: '#e63946', fontWeight: 'bold', marginTop: 6 }}>
                        {Number(service?.price || 0).toLocaleString('vi-VN')} VNĐ
                    </Text>
                    {!!service?.description && (
                        <Text style={{ fontSize: 14, color: '#666', marginTop: 8 }}>
                            {service.description}
                        </Text>
                    )}
                </View>

                <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 6 }}>
                    Ghi chú cho Provider (không bắt buộc)
                </Text>
                <TextInput
                    style={{
                        backgroundColor: '#fff',
                        padding: 12,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: '#ddd',
                        minHeight: 110,
                        textAlignVertical: 'top',
                        marginBottom: 20,
                    }}
                    placeholder="Mô tả nhu cầu hoặc yêu cầu của bạn..."
                    multiline
                    value={note}
                    onChangeText={setNote}
                />

                <TouchableOpacity
                    style={{
                        backgroundColor: '#28a745',
                        padding: 15,
                        borderRadius: 8,
                        alignItems: 'center',
                    }}
                    onPress={handleConfirmBooking}
                    disabled={isLoading}
                >
                    {isLoading
                        ? <ActivityIndicator color="#fff" />
                        : <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                            Gửi yêu cầu đặt dịch vụ
                        </Text>}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaContainer>
    );
}
