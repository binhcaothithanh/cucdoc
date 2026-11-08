
// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, ActivityIndicator } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchWallFeed } from '../../store/slices/wallSlice';
// import { wallStyles } from './wallStyle';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import ItemPost from '../../components/zones/itemPost/ItemPost';

// export default function WallScreen({ navigation }) {
//     const dispatch = useDispatch();
//     const { feedServices, isLoading, isMoreLoading, page, hasMore } = useSelector((state) => state.wall); // Hoặc lấy state tương ứng từ useSelector bên dưới

//     // Lấy state từ wall slice
//     // const wallState = useSelector((state) => state.wall);
//     // const { feedServices, isLoading, isMoreLoading, page, hasMore } = wallState;

//     // Tải dữ liệu trang đầu tiên khi mở màn hình
//     useEffect(() => {
//         dispatch(fetchWallFeed(1));
//     }, [dispatch]);

//     // Hàm load thêm dữ liệu khi kéo đến cuối danh sách
//     const handleLoadMore = () => {
//         if (isLoading || isMoreLoading || !hasMore) return;
//         const nextPage = page + 1;
//         dispatch(fetchWallFeed(nextPage));
//     };

//     // Component hiển thị loading ở dưới cùng khi đang tải thêm
//     const renderFooter = () => {
//         if (!isMoreLoading) return null;
//         return (
//             <View style={{ paddingVertical: 20 }}>
//                 <ActivityIndicator size="small" color="#007AFF" />
//             </View>
//         );
//     };

//     return (
//         <SafeAreaContainer style={wallStyles.safeAreaContainer}>
//             <View style={wallStyles.container}>
//                 {isLoading && feedServices.length === 0 ? (
//                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                         <ActivityIndicator size="large" color="#007AFF" />
//                     </View>
//                 ) : (
//                     <FlatList
//                         showsVerticalScrollIndicator={false}
//                         contentContainerStyle={{ paddingBottom: 20 }} 
//                         data={feedServices}
//                         keyExtractor={(item, index) => `${item.author_id}_${item.id}_${index}`}
//                         renderItem={({ item }) => <ItemPost item={item} navigation={navigation} />}
//                         onEndReached={handleLoadMore}
//                         onEndReachedThreshold={0.5} // Kích hoạt khi cuộn đến 50% cuối danh sách
//                         ListFooterComponent={renderFooter}
//                     />
//                 )}
//             </View>
//         </SafeAreaContainer>
//     );
// }

import React, { useCallback, useEffect, useRef } from 'react';
import {
    View,
    FlatList,
    ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { fetchWallFeed } from '../../store/slices/wallSlice';
import { wallStyles } from './wallStyle';
import SafeAreaContainer from '../../components/common/SafeAreaContainer';
import ItemPost from '../../components/zones/itemPost/ItemPost';

export default function WallScreen({ navigation }) {
    const dispatch = useDispatch();

    const {
        feedServices,
        isLoading,
        isMoreLoading,
        page,
        hasMore,
    } = useSelector((state) => state.wall);

    // Prevent duplicate load-more requests before Redux updates.
    const loadingMoreRef = useRef(false);

    // Initial load
    useEffect(() => {
        dispatch(fetchWallFeed(1));
    }, [dispatch]);

    // Load next page
    const handleLoadMore = useCallback(() => {
        if (loadingMoreRef.current) {
            return;
        }

        if (isLoading || isMoreLoading || !hasMore) {
            return;
        }

        // Do not request page 2 before page 1 has loaded.
        if (page < 1) {
            return;
        }

        const nextPage = page + 1;

        loadingMoreRef.current = true;

        console.log(
            `[WallScreen] currentPage=${page}, nextPage=${nextPage}`
        );

        dispatch(fetchWallFeed(nextPage))
            .unwrap()
            .catch((error) => {
                console.error(
                    `[WallScreen] Failed to load page ${nextPage}:`,
                    error
                );
            })
            .finally(() => {
                loadingMoreRef.current = false;
            });
    }, [
        dispatch,
        page,
        isLoading,
        isMoreLoading,
        hasMore,
    ]);

    // Footer loading indicator
    const renderFooter = useCallback(() => {
        if (!isMoreLoading) {
            return null;
        }

        return (
            <View style={{ paddingVertical: 20 }}>
                <ActivityIndicator
                    size="small"
                    color="#007AFF"
                />
            </View>
        );
    }, [isMoreLoading]);

    // Initial loading screen
    if (isLoading && feedServices.length === 0) {
        return (
            <SafeAreaContainer
                style={wallStyles.safeAreaContainer}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <ActivityIndicator
                        size="large"
                        color="#007AFF"
                    />
                </View>
            </SafeAreaContainer>
        );
    }

    // Wall feed
    return (
        <SafeAreaContainer
            style={wallStyles.safeAreaContainer}
        >
            <View style={wallStyles.container}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingBottom: 20,
                    }}
                    data={feedServices}
                    keyExtractor={(item, index) =>
                        `${item.item_type} _${item.id} _${index}`
                    }
                    renderItem={({ item }) => (
                        <ItemPost
                            item={item}
                            navigation={navigation}
                        />
                    )}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.2}
                    ListFooterComponent={renderFooter}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={7}
                    removeClippedSubviews={true}
                />
            </View>
        </SafeAreaContainer>
    );
}