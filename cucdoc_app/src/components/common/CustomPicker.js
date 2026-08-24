import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Alert } from 'react-native';

export default function CustomPicker({ label, value, options, onSelect, placeholder }) {
    const handlePress = () => {
        const buttons = options.map((item) => ({
            text: item.label,
            onPress: () => onSelect(item.value)
        }));
        buttons.push({ text: 'Hủy', style: 'cancel' });

        Alert.alert(label || 'Lựa chọn', 'Vui lòng chọn một mục bên dưới:', buttons);
    };

    // Tìm label tương ứng với value hiện tại
    const selectedItem = options.find(item => item.value === value);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TouchableOpacity style={styles.pickerBox} onPress={handlePress}>
                <Text style={[styles.text, !selectedItem && styles.placeholderText]}>
                    {selectedItem ? selectedItem.label : (placeholder || 'Chọn...')}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 15, width: '100%' },
    label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 5 },
    pickerBox: {
        height: 48,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    text: { fontSize: 16, color: '#333' },
    placeholderText: { color: '#999' }
});