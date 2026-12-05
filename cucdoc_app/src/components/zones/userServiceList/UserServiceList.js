
// import React, { useEffect } from 'react';
// import {
//     View,
//     Text,
//     FlatList,
//     ScrollView,
//     ActivityIndicator,
// } from 'react-native';
// import { useSelector, useDispatch } from 'react-redux';

// import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
// import CustomButton from '../../../components/common/CustomButton';
// import { fetchServices } from '../../../store/slices/profileSlice';
// import ItemService from './itemService/ItemService';
// import { styles } from './Style';

// export default function UserServiceList({
//     navigation,
//     route,
//     isTab = false,
// }) {
//     const dispatch = useDispatch();

//     const userInfo = useSelector((state) => state.auth.userInfo);
//     const { services, isLoading } = useSelector(
//         (state) => state.profile
//     );

//     const isInTab = isTab || route?.params?.isTab;
//     const serviceList = services || [];

//     useEffect(() => {
//         if (userInfo?.id) {
//             dispatch(fetchServices(userInfo.id));
//         }
//     }, [dispatch, userInfo?.id, userInfo?.role]);

//     const handleAddService = () => {
//         navigation.navigate('AddService', { service: null });
//     };
//     console.log('UserServiceList - isInTab:', isInTab);
//     console.log('UserServiceList - serviceList:', serviceList);
//     const renderHeader = () => (
//         <View style={styles.actionWrapper}>
//             <CustomButton
//                 title="+ Thêm dịch vụ"
//                 onPress={handleAddService}
//             />
//         </View>
//     );

//     const renderEmpty = () => (
//         <Text style={styles.emptyText}>
//             Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
//         </Text>
//     );

//     if (isLoading && serviceList.length === 0) {
//         return (
//             <View
//                 style={[
//                     styles.loadingContainer,
//                     isInTab && styles.tabContainer,
//                 ]}
//             >
//                 <ActivityIndicator
//                     size="large"
//                     color="#E63946"
//                 />
//             </View>
//         );
//     }

//     if (isInTab) {
//         return (
//             <View style={styles.tabContainer}>
//                 {renderHeader()}
//                 <ScrollView
//                     style={styles.tabScrollView}
//                     contentContainerStyle={styles.tabScrollContent}
//                     showsVerticalScrollIndicator={false}
//                     nestedScrollEnabled
//                 >
//                     {serviceList.length > 0
//                         ? serviceList.map((item) => (
//                             <ItemService
//                                 key={String(item.id)}
//                                 item={item}
//                                 navigation={navigation}
//                             />
//                         ))
//                         : renderEmpty()}
//                 </ScrollView>
//             </View>
//         );
//     }

//     return (
//         <SafeAreaContainer style={styles.screenContainer}>
//             {renderHeader()}

//             <FlatList
//                 data={serviceList}
//                 keyExtractor={(item) => String(item.id)}
//                 renderItem={({ item }) => (
//                     <ItemService
//                         item={item}
//                         navigation={navigation}
//                     />
//                 )}
//                 // ListHeaderComponent={renderHeader}
//                 ListEmptyComponent={renderEmpty}
//                 contentContainerStyle={styles.screenListContent}
//                 showsVerticalScrollIndicator={false}
//             />
//         </SafeAreaContainer>
//     );
// }




import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
import CustomButton from '../../../components/common/CustomButton';
import { fetchServices } from '../../../store/slices/profileSlice';
import ItemService from './itemService/ItemService';
import { styles } from './Style';

export default function UserServiceList({
    navigation,
    route,
}) {
    const dispatch = useDispatch();

    const userInfo = useSelector((state) => state.auth.userInfo);
    const { services, isLoading } = useSelector(
        (state) => state.profile
    );

    const serviceList = services || [];

    useEffect(() => {
        if (userInfo?.role === 'provider' && userInfo?.id) {
            dispatch(fetchServices());
        }
    }, [dispatch, userInfo?.id, userInfo?.role]);

    const handleAddService = () => {
        navigation.navigate('AddService', { service: null });
    };
    // console.log('UserServiceList - isInTab:', isInTab);
    const renderHeader = () => (
        <View style={styles.actionWrapper}>
            <CustomButton
                title="+ Thêm dịch vụ"
                onPress={handleAddService}
            />
        </View>
    );

    const renderEmpty = () => (
        <Text style={styles.emptyText}>
            Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
        </Text>
    );

    if (isLoading && serviceList.length === 0) {
        return (
            <View
                style={[
                    styles.loadingContainer,
                ]}
            >
                <ActivityIndicator
                    size="large"
                    color="#E63946"
                />
            </View>
        );
    }

    return (
        <SafeAreaContainer style={styles.screenContainer}>
            {userInfo?.status !== 'banned' ? renderHeader() : null}
            <FlatList
                data={serviceList}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <ItemService
                        item={item}
                        navigation={navigation}
                    />
                )}
                // ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmpty}
                contentContainerStyle={styles.screenListContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaContainer>
    );
}
