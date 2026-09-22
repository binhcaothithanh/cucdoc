import { StyleSheet } from 'react-native';

export const itemStyle = StyleSheet.create({
    card: { 
        backgroundColor: '#fff', 
        borderRadius: 10, 
        marginBottom: 16, 
        padding: 12, 
        shadowColor: '#000', 
        shadowOpacity: 0.05, 
        shadowRadius: 4, 
        elevation: 2 
    },
    providerHeader: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 10 
    },
    avatarPlaceholder: { 
        width: 36, 
        height: 36, 
        borderRadius: 18, 
        backgroundColor: '#28a745', 
        justifyContent: 'center', 
        alignItems: 'center', 
        marginRight: 10 
    },
    providerName: { 
        fontWeight: 'bold', 
        fontSize: 14 
    },
    postTypeLabel: { 
        fontSize: 11, 
        color: '#666' 
    },
    serviceImage: { 
        width: '100%', 
        height: 180, 
        borderRadius: 8, 
        marginBottom: 8, 
        backgroundColor: '#eee' 
    },
    serviceBody: { 
        marginBottom: 10 
    },
    serviceTitle: { 
        fontSize: 16, 
        fontWeight: 'bold', 
        color: '#333' 
    },
    servicePrice: { 
        fontSize: 14, 
        fontWeight: '600', 
        color: '#e63946', 
        marginVertical: 2 
    },
    serviceDesc: { 
        fontSize: 13, 
        color: '#444' 
    },
    bookButton: { 
        backgroundColor: '#28a745', 
        paddingVertical: 10, 
        borderRadius: 6, 
        alignItems: 'center' 
    },
    bookButtonText: { 
        color: '#fff', 
        fontWeight: 'bold' 
    }
});