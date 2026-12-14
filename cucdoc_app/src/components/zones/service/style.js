import React from 'react';

import {StyleSheet} from 'react-native';
export const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        // marginBottom: 14,
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: '#F3F4F6',
    },
    body: {
        padding: 14,
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111827',
    },
    price: {
        fontSize: 15,
        fontWeight: '700',
        color: '#DC2626',
        marginTop: 6,
    },
    description: {
        fontSize: 14,
        color: '#4B5563',
        marginTop: 6,
        lineHeight: 20,
    },
    createdAt: {
        fontSize: 10,
        color: '#6B7280',
        marginTop: 8,
    },
});