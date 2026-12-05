import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SafeAreaContainer({ children, style }) {
    return (
        <SafeAreaView style={[styles.safeArea, style]} edges={['top', 'left', 'right']}>
            <View style={[styles.container, style]}>
                {children}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f8f9fa', // Đồng bộ màu nền chung của app
    },
    container: {
        flex: 1,
    }
});