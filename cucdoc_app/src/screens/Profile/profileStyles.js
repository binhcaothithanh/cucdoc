import { StyleSheet } from 'react-native';

export const profileStyles = StyleSheet.create({
    safeAreaContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    container: { flex: 1, backgroundColor: '#f9f9f9', padding: 16 },
    headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#222', marginBottom: 15 },
    sectionCard: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#007AFF', marginBottom: 10 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 10 },
    statusActive: { backgroundColor: '#e6f4ea', color: '#137333' },
    statusBusy: { backgroundColor: '#fef7e0', color: '#b06000' },
    statusOffline: { backgroundColor: '#f1f3f4', color: '#5f6368' },
    statusLocked: { backgroundColor: '#fce8e6', color: '#c5221f' },
    serviceItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    serviceTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
    servicePrice: { fontSize: 14, color: '#007AFF', fontWeight: 'bold' },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: '#f1f3f4',
        borderRadius: 8,
        marginVertical: 12,
        padding: 4,
    },
    tabItem: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 6,
    },
    activeTabItem: {
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    tabText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#007AFF',
        fontWeight: '700',
    },
    tabContent: {
        minHeight: 200,
    },
    emptyContainer: {
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: '#888',
        fontSize: 14,
    },
});