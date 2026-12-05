import { StyleSheet } from 'react-native';

export const Styles = StyleSheet.create({
    safeAreaContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    container: {
        flex: 1,
        padding: 12
    },
    screenContainer: {
        paddingHorizontal: 10,
        // paddingBottom: 24,
        flex: 1,
        // backgroundColor: 'aqua',
    },
    openModalBtn: {
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        // alignSelf: 'center',
    },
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
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center'
    },
    textArea: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        height: 60,
        textAlignVertical: 'top',
        marginBottom: 12
    },
    pickImgBtn: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#007AFF',
        borderRadius: 8,
        alignItems: 'center',
        borderStyle: 'dashed',
        marginBottom: 10
    },
    previewThumb: {
        width: '100%',
        height: 120,
        borderRadius: 8,
        marginBottom: 10
    },
    modalBtn: {
        flex: 1,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5
    },
    serviceSelectItem: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 6,
        marginBottom: 6,
        backgroundColor: '#fafafa',
    },
    serviceSelectActive: {
        borderColor: '#007AFF',
        backgroundColor: '#eef6ff',
    },
    sectionCard: { backgroundColor: '#fff', borderRadius: 10, padding: 15, borderWidth: 1, borderColor: '#eee', paddingBottom: 500 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#007AFF', marginBottom: 10 },
screenListContent: { 
    // backgroundColor: 'yellow', paddingBottom: 0 
},

});