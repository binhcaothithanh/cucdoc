

import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

// import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
import CustomButton from '../../../components/common/CustomButton';
import { fetchServices  } from '../../../store/slices/profileSlice';
import ItemService from '../../../components/zones/userServiceList/itemService/ItemService';
import { Styles } from './Style';

export default function UserServiceListSmall({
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
        <View style={Styles.actionWrapper}>
            <CustomButton
                title="+ Thêm dịch vụ"
                onPress={handleAddService}
            />
        </View>
    );

    const renderEmpty = () => (
        <Text style={Styles.emptyText}>
            Chưa có dịch vụ nào. Hãy bấm thêm dịch vụ mới!
        </Text>
    );

    if (isLoading && serviceList.length === 0) {
        return (
            <View
                style={[
                    Styles.loadingContainer,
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
        <View style={Styles.screenContainer}>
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
                contentContainerStyle={Styles.screenListContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}
