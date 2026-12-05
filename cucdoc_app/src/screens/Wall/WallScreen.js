
// import React, { useCallback, useEffect, useRef } from 'react';
// import {
//     View,
//     FlatList,
//     ActivityIndicator,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';

// import { fetchWallFeed } from '../../store/slices/wallSlice';
// import { wallStyles } from './wallStyle';
// import SafeAreaContainer from '../../components/common/SafeAreaContainer';
// import ItemPost from '../../components/zones/itemPost/ItemPost';

// export default function WallScreen({ navigation }) {
//     const dispatch = useDispatch();

//     const {
//         feedServices,
//         isLoading,
//         isMoreLoading,
//         page,
//         hasMore,
//     } = useSelector((state) => state.wall);

//     // Prevent duplicate load-more requests before Redux updates.
//     const loadingMoreRef = useRef(false);
//     console.log('load more...');
//     // Initial load
//     useEffect(() => {
//         dispatch(fetchWallFeed(1));
//     }, [dispatch]);

//     // Load next page
//     const handleLoadMore = useCallback(() => {
//         if (loadingMoreRef.current) {
//             return;
//         }

//         if (isLoading || isMoreLoading || !hasMore) {
//             return;
//         }

//         // Do not request page 2 before page 1 has loaded.
//         if (page < 1) {
//             return;
//         }

//         const nextPage = page + 1;

//         loadingMoreRef.current = true;

//         dispatch(fetchWallFeed(nextPage))
//             .unwrap()
//             .catch((error) => {
//             })
//             .finally(() => {
//                 loadingMoreRef.current = false;
//             });
//     }, [
//         dispatch,
//         page,
//         isLoading,
//         isMoreLoading,
//         hasMore,
//     ]);

//     // Footer loading indicator
//     const renderFooter = useCallback(() => {
//         if (!isMoreLoading) {
//             return null;
//         }

//         return (
//             <View style={{ paddingVertical: 20 }}>
//                 <ActivityIndicator
//                     size="small"
//                     color="#007AFF"
//                 />
//             </View>
//         );
//     }, [isMoreLoading]);

//     // Initial loading screen
//     if (isLoading && feedServices.length === 0) {
//         return (
//             <SafeAreaContainer
//                 style={wallStyles.safeAreaContainer}
//             >
//                 <View
//                     style={{
//                         flex: 1,
//                         justifyContent: 'center',
//                         alignItems: 'center',
//                     }}
//                 >
//                     <ActivityIndicator
//                         size="large"
//                         color="#007AFF"
//                     />
//                 </View>
//             </SafeAreaContainer>
//         );
//     }

//     // Wall feed
//     return (
//         <SafeAreaContainer
//             style={wallStyles.safeAreaContainer}
//         >
//             <View style={wallStyles.container}>
//                 <FlatList
//                     showsVerticalScrollIndicator={false}
//                     contentContainerStyle={{
//                         paddingBottom: 20,
//                     }}
//                     data={feedServices}
//                     keyExtractor={(item, index) =>
//                         `${item.feed_type} _${item.id} _${index}`
//                     }
//                     renderItem={({ item }) => (
//                         <ItemPost
//                             item={item}
//                             navigation={navigation}
//                         />
//                     )}
//                     onEndReached={handleLoadMore}
//                     onEndReachedThreshold={0.2}
//                     ListFooterComponent={renderFooter}
//                     initialNumToRender={10}
//                     maxToRenderPerBatch={10}
//                     windowSize={7}
//                     removeClippedSubviews={true}
//                 />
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
    const loadMoreTaskRef = useRef(null);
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

        const task = dispatch(fetchWallFeed(nextPage));
        loadMoreTaskRef.current = task;

        task.unwrap()
            .catch((error) => {
                console.warn('Wall load-more failed:', error);
            })
            .finally(() => {
                loadingMoreRef.current = false;

                if (loadMoreTaskRef.current === task) {
                    loadMoreTaskRef.current = null;
                }
            });
    }, [
        dispatch,
        page,
        isLoading,
        isMoreLoading,
        hasMore,
    ]);

    // Pull down to refresh the feed from page 1.
    // Cancel an in-flight load-more request to avoid appending stale page data.
    const handleRefresh = useCallback(() => {
        if (isLoading) {
            return;
        }

        if (loadMoreTaskRef.current) {
            loadMoreTaskRef.current.abort();
            loadMoreTaskRef.current = null;
        }

        loadingMoreRef.current = false;
        dispatch(fetchWallFeed(1));
    }, [dispatch, isLoading]);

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
                    refreshing={isLoading && feedServices.length > 0}
                    onRefresh={handleRefresh}
                    keyExtractor={(item, index) =>
                        `${item.feed_type} _${item.id} _${index}`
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