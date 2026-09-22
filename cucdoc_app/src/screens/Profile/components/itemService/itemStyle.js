import { StyleSheet } from 'react-native';

export const itemStyle = StyleSheet.create({
    serviceItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    serviceTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
    servicePrice: {
        fontSize: 14, color: '#007AFF', fontWeight: 'bold', marginTop: 4
    },
    serviceStatus: { fontSize: 11, color: 'gray', marginTop: 2 },
    });