// import React from 'react';
// import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
// import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
// import { getPostImageUrl } from '../../../utils/imageHelper';

// export default function PostDetailScreen({ route, navigation }) {
//     // Nhận toàn bộ object item từ feed truyền qua
//     // const { post } = route.params;
//     const post = route.params?.post ?? null;
//     const imageUri = getPostImageUrl(post?.images);
//     console.log('PostDetailScreen received post:', post);
//     console.log('Image URI:', imageUri);
//     return (
//         <SafeAreaContainer style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
//             <ScrollView style={{ padding: 16 }}>
//                 {/* Hình ảnh bài viết nếu có */}
//                 {post?.images && (
//                     <Image
//                         source={{ uri: imageUri }}
//                         style={{ width: '100%', height: 220, borderRadius: 8, marginBottom: 15 }}
//                         resizeMode="cover"
//                     />
//                 )}

//                 <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
//                     <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#222', marginBottom: 10 }}>
//                         {post?.title}
//                     </Text>
//                     <Text style={{ color: '#444', lineHeight: 22, fontSize: 15 }}>
//                         {post?.description}
//                     </Text>
//                 </View>

//                 {/* Nếu bài viết có gắn kèm service_id / dịch vụ liên kết */}
//                 {post?.service_id && (
//                     <TouchableOpacity
//                         style={{
//                             backgroundColor: '#fff',
//                             padding: 16,
//                             borderRadius: 8,
//                             borderWidth: 1,
//                             borderColor: '#007AFF',
//                             flexDirection: 'row',
//                             justifyContent: 'space-between',
//                             alignItems: 'center'
//                         }}
//                         onPress={() => {
//                             // Chuyển sang ServiceDetailScreen và truyền dữ liệu dịch vụ tương ứng
//                             // Lưu ý: Nếu post object của bạn chứa thông tin dịch vụ, hoặc bạn truyền serviceId để fetch/gửi object phù hợp.
//                             navigation.navigate('ServiceDetail', {
//                                 serviceId: post.service_id
//                             });
//                         }}
//                     >
//                         <View style={{ flex: 1, marginRight: 10 }}>
//                             <Text style={{ fontSize: 12, color: '#888', textTransform: 'uppercase' }}>Dịch vụ liên quan</Text>
//                             <Text style={{ fontSize: 16, fontWeight: '600', color: '#007AFF', marginTop: 2 }}>
//                                 Xem chi tiết dịch vụ
//                             </Text>
//                         </View>
//                         <Text style={{ fontSize: 18, color: '#007AFF' }}>➔</Text>
//                     </TouchableOpacity>
//                 )}
//             </ScrollView>
//         </SafeAreaContainer>
//     );
// }



import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';

import SafeAreaContainer from '../../../components/common/SafeAreaContainer';
import AppImage from '../../../components/common/AppImage';

export default function PostDetailScreen({ route, navigation }) {
    const post = route.params?.post ?? null;

    return (
        <SafeAreaContainer
            style={{
                flex: 1,
                backgroundColor: '#f8f9fa',
            }}
        >
            <ScrollView
                contentContainerStyle={{
                    padding: 16,
                    paddingBottom: 30,
                }}
                showsVerticalScrollIndicator={false}
            >
                {/* Ảnh bài viết */}
                <AppImage
                    imagePath={post?.images}
                    type="post"
                    style={{
                        width: '100%',
                        height: 220,
                        borderRadius: 8,
                        marginBottom: 15,
                    }}
                />

                {/* Nội dung bài viết */}
                <View
                    style={{
                        backgroundColor: '#fff',
                        padding: 16,
                        borderRadius: 8,
                        marginBottom: 20,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: 'bold',
                            color: '#222',
                            marginBottom: 10,
                        }}
                    >
                        {post?.title}
                    </Text>

                    <Text
                        style={{
                            color: '#444',
                            lineHeight: 22,
                            fontSize: 15,
                        }}
                    >
                        {post?.description}
                    </Text>
                </View>

                {/* Dịch vụ liên quan */}
                {post?.service_id && (
                    <TouchableOpacity
                        style={{
                            backgroundColor: '#fff',
                            padding: 16,
                            borderRadius: 8,
                            borderWidth: 1,
                            borderColor: '#007AFF',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            navigation.navigate('ServiceDetail', {
                                serviceId: post.service_id,
                            });
                        }}
                    >
                        <View
                            style={{
                                flex: 1,
                                marginRight: 10,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 12,
                                    color: '#888',
                                    textTransform: 'uppercase',
                                }}
                            >
                                Dịch vụ liên quan
                            </Text>

                            <Text
                                style={{
                                    fontSize: 16,
                                    fontWeight: '600',
                                    color: '#007AFF',
                                    marginTop: 2,
                                }}
                            >
                                Xem chi tiết dịch vụ
                            </Text>
                        </View>

                        <Text
                            style={{
                                fontSize: 18,
                                color: '#007AFF',
                            }}
                        >
                            ➔
                        </Text>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </SafeAreaContainer>
    );
}
