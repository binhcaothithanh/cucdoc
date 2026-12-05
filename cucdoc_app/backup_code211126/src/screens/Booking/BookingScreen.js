import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useDispatch } from 'react-redux';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import { createBooking } from '../../store/slices/wallSlice';

export default function BookingScreen({ route, navigation }) {
    const { service } = route.params;
    const dispatch = useDispatch();

    const [bookingDate, setBookingDate] = useState(''); // YYYY-MM-DD
    const [startTime, setStartTime] = useState('');     // HH:MM
    const [note, setNote] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirmBooking = async () => {
        if (!bookingDate || !startTime) {
            Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ ngày và giờ bắt đầu thực hiện.');
            return;
        }

        setIsLoading(true);
        const payload = {
            service_id: service.id,
            booking_date: bookingDate,
            start_time: startTime.length === 5 ? `${startTime}:00` : startTime, // Đảm bảo đúng format HH:MM:SS của kiểu TIME trong SQL
            note: note,
        };

        try {
            const resultAction = await dispatch(createBooking(payload));
            
            if (createBooking.fulfilled.match(resultAction)) {
                Alert.alert('Thành công', 'Đã gửi yêu cầu đặt lịch tới Provider!', [
                    { text: 'OK', onPress: () => {
                        navigation.navigate('CustomerBookings'); // Chuyển sang màn hình quản lý booking của customer
                    } }
                ]);
            } else {
                Alert.alert('Thất bại', resultAction.payload || 'Không thể tạo đơn đặt lịch.');
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Đã có lỗi xảy ra trong quá trình gửi yêu cầu.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
            <ScrollView style={{ padding: 16 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>Đặt lịch dịch vụ</Text>

                {/* Card hiển thị thông tin dịch vụ */}
                <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#007AFF' }}>{service?.title}</Text>
                    <Text style={{ fontSize: 15, color: '#e63946', fontWeight: 'bold', marginTop: 5 }}>
                        {service?.price ? `${Number(service.price).toLocaleString()} VNĐ` : '0 VNĐ'}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#666', marginTop: 5 }}>{service?.description}</Text>
                </View>

                {/* Nhập liệu Ngày và Giờ */}
                <View style={{ marginBottom: 15 }}>
                    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 4, color: '#555' }}>Ngày thực hiện (YYYY-MM-DD):</Text>
                    <TextInput
                        style={{ backgroundColor: '#fff', padding: 10, borderRadius: 6, borderWidth: 1, borderColor: '#ddd', marginBottom: 12 }}
                        placeholder="Ví dụ: 2026-06-10"
                        value={bookingDate}
                        onChangeText={setBookingDate}
                    />

                    <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 4, color: '#555' }}>Giờ bắt đầu (HH:MM):</Text>
                    <TextInput
                        style={{ backgroundColor: '#fff', padding: 10, borderRadius: 6, borderWidth: 1, borderColor: '#ddd' }}
                        placeholder="Ví dụ: 14:00"
                        value={startTime}
                        onChangeText={setStartTime}
                    />
                </View>

                <Text style={{ fontSize: 12, fontWeight: 'bold', marginBottom: 4, color: '#555' }}>Ghi chú thêm:</Text>
                <TextInput
                    style={{ backgroundColor: '#fff', padding: 10, borderRadius: 6, borderWidth: 1, borderColor: '#ddd', height: 80, textAlignVertical: 'top', marginBottom: 20 }}
                    placeholder="Nhập yêu cầu cụ thể cho HLV/Thợ..."
                    multiline
                    value={note}
                    onChangeText={setNote}
                />

                <TouchableOpacity
                    style={{ backgroundColor: '#28a745', padding: 15, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}
                    onPress={handleConfirmBooking}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Xác nhận Đặt lịch</Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaContainer>
    );
}