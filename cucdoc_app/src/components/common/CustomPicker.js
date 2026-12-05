// import React from 'react';
// import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
// import { Alert } from 'react-native';

// export default function CustomPicker({ label, value, options, onSelect, placeholder }) {
//     const handlePress = () => {
//         const buttons = options.map((item) => ({
//             text: item.label,
//             onPress: () => onSelect(item.value)
//         }));
//         buttons.push({ text: 'Hủy', style: 'cancel' });

//         Alert.alert(label || 'Lựa chọn', 'Vui lòng chọn một mục bên dưới:', buttons);
//     };

//     // Tìm label tương ứng với value hiện tại
//     const selectedItem = options.find(item => item.value === value);

//     return (
//         <View style={styles.container}>
//             {label && <Text style={styles.label}>{label}</Text>}
//             <TouchableOpacity style={styles.pickerBox} onPress={handlePress}>
//                 <Text style={[styles.text, !selectedItem && styles.placeholderText]}>
//                     {selectedItem ? selectedItem.label : (placeholder || 'Chọn...')}
//                 </Text>
//             </TouchableOpacity>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: { marginBottom: 15, width: '100%' },
//     label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 5 },
//     pickerBox: {
//         height: 48,
//         borderWidth: 1,
//         borderColor: '#ddd',
//         borderRadius: 8,
//         paddingHorizontal: 12,
//         backgroundColor: '#fff',
//         justifyContent: 'center',
//     },
//     text: { fontSize: 16, color: '#333' },
//     placeholderText: { color: '#999' }
// });

import React, { useState } from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
    Modal,
    FlatList,
    Pressable,
} from 'react-native';

export default function CustomPicker({ label, value, options = [], onSelect, placeholder }) {
    const [visible, setVisible] = useState(false);

    const selectedItem = options.find((item) => item.value === value);

    const handleSelect = (itemValue) => {
        setVisible(false);
        onSelect(itemValue);
    };

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TouchableOpacity
                style={styles.pickerBox}
                activeOpacity={0.75}
                onPress={() => setVisible(true)}
            >
                <Text
                    style={[styles.text, !selectedItem && styles.placeholderText]}
                    numberOfLines={1}
                >
                    {selectedItem ? selectedItem.label : placeholder || 'Chọn...'}
                </Text>
                <Text style={styles.chevron}>▾</Text>
            </TouchableOpacity>

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
                    <Pressable style={styles.sheet} onPress={() => {}}>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>{label || 'Lựa chọn'}</Text>
                            <TouchableOpacity onPress={() => setVisible(false)}>
                                <Text style={styles.cancelText}>Hủy</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={options}
                            keyExtractor={(item) => String(item.value)}
                            renderItem={({ item }) => {
                                const isSelected = item.value === value;
                                return (
                                    <TouchableOpacity
                                        style={[styles.optionRow, isSelected && styles.optionRowActive]}
                                        onPress={() => handleSelect(item.value)}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                isSelected && styles.optionTextActive,
                                            ]}
                                        >
                                            {item.label}
                                        </Text>
                                        {isSelected && <Text style={styles.checkmark}>✓</Text>}
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 12, width: '100%' },
    label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
    pickerBox: {
        height: 46,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    text: { fontSize: 15, color: '#222', flex: 1, marginRight: 8 },
    placeholderText: { color: '#999' },
    chevron: { fontSize: 14, color: '#666' },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        maxHeight: '70%',
        paddingBottom: 20,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    sheetTitle: { fontSize: 16, fontWeight: '700', color: '#222' },
    cancelText: { fontSize: 15, fontWeight: '600', color: '#666' },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#f0f0f0',
    },
    optionRowActive: { backgroundColor: '#f0f7ff' },
    optionText: { fontSize: 15, color: '#333' },
    optionTextActive: { color: '#007AFF', fontWeight: '700' },
    checkmark: { fontSize: 16, fontWeight: '700', color: '#007AFF' },
});