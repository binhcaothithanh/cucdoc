
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { authInstance } from '../../utils/api';

// // Thunk lấy danh sách News Feed với hỗ trợ phân trang (page)
// export const fetchWallFeed = createAsyncThunk(
//     'wall/fetchWallFeed',
//     async (page = 1, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.get(`/api/wall/feed?page=${page}`);
//             console.log('fetchWallFeed API response:', res);
//             if (res.status) {
//                 return { data: res.data, page };
//             } else {
//                 return rejectWithValue(res.data.message);
//             }
//         } catch (error) {
//             return rejectWithValue(error.message || 'Lỗi kết nối server');
//         }
//     }
// );

// export const fetchPublicProfile = createAsyncThunk(
//     'wall/fetchPublicProfile',
//     async (userId, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.get(`api/profile/public_profile?user_id=${userId}`);
//             if (response.status) {
//                 return response.data;
//             } else {
//                 return rejectWithValue(response.message);
//             }
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối máy chủ');
//         }
//     }
// );

// export const createBooking = createAsyncThunk(
//     'wall/createBooking',
//     async (bookingData, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post('api/bookings/create', bookingData);
//             if (response.status) {
//                 return response.data;
//             } else {
//                 return rejectWithValue(response.message);
//             }
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối máy chủ');
//         }
//     }
// );

// export const fetchProviderBookings = createAsyncThunk(
//     'wall/fetchProviderBookings',
//     async (status = 'pending', { rejectWithValue }) => {
//         try {
//             const response = await authInstance.get(`api/bookings/provider_list?status=${status}`);
//             if (response.status) return response.data;
//             return rejectWithValue(response.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi tải danh sách');
//         }
//     }
// );

// export const updateBookingStatus = createAsyncThunk(
//     'wall/updateBookingStatus',
//     async ({ booking_id, status }, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post('api/bookings/update_status', { booking_id, status });
//             if (response.status) return { booking_id, status };
//             return rejectWithValue(response.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi cập nhật');
//         }
//     }
// );

// const wallSlice = createSlice({
//     name: 'wall',
//     initialState: {
//         feedServices: [],
//         selectedProfile: null,
//         selectedServices: [],
//         page: 1,
//         hasMore: true, // Kiểm tra xem còn dữ liệu để load tiếp không
//         isLoading: false,
//         isMoreLoading: false, // Trạng thái riêng khi đang tải thêm ở cuối danh sách
//         profileLoading: false,
//         profileError: null,
//         error: null,
//     },
//     reducers: {},
//     extraReducers: (builder) => {
//         builder
//             .addCase(fetchPublicProfile.pending, (state) => {
//                 state.profileLoading = true;
//                 state.profileError = null;
//             })
//             .addCase(fetchPublicProfile.fulfilled, (state, action) => {
//                 state.profileLoading = false;
//                 state.selectedProfile = action.payload.user;
//                 state.selectedServices = action.payload.services;
//             })
//             .addCase(fetchPublicProfile.rejected, (state, action) => {
//                 state.profileLoading = false;
//                 state.profileError = action.payload;
//             })

//             // Xử lý fetchWallFeed cho cả lần đầu và load more
//             .addCase(fetchWallFeed.pending, (state, action) => {
//                 // Nếu là trang 1 thì bật isLoading, ngược lại bật isMoreLoading
//                 const requestedPage = action.meta.arg || 1;
//                 if (requestedPage === 1) {
//                     state.isLoading = true;
//                 } else {
//                     state.isMoreLoading = true;
//                 }
//             })
//             .addCase(fetchWallFeed.fulfilled, (state, action) => {
//                 const { data, page } = action.payload;
//                 state.isLoading = false;
//                 state.isMoreLoading = false;

//                 if (page === 1) {
//                     state.feedServices = data;
//                 } else {
//                     // Nối tiếp dữ liệu mới vào danh sách cũ
//                     state.feedServices = [...state.feedServices, ...data];
//                 }

//                 // Nếu dữ liệu trả về rỗng hoặc ít hơn số lượng chuẩn mỗi trang thì đánh dấu hết dữ liệu
//                 if (!data || data.length === 0) {
//                     state.hasMore = false;
//                 } else {
//                     state.page = page;
//                 }
//             })
//             .addCase(fetchWallFeed.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.isMoreLoading = false;
//                 state.error = action.payload;
//             });
//     }
// });

// export default wallSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

// Fetch paginated wall feed.
// Prevent duplicate requests for the same page.
export const fetchWallFeed = createAsyncThunk(
    'wall/fetchWallFeed',
    async (page = 1, { rejectWithValue }) => {
        try {
            const res = await authInstance.get(
                `/api/wall/feed?page=${page}`
            );

            console.log(`[wall] fetchWallFeed page=${page}`, res);

            if (res.status) {
                const data = Array.isArray(res.data)
                    ? res.data
                    : [];

                return { data, page };
            }

            return rejectWithValue(
                res.data?.message || 'Unable to load wall feed'
            );
        } catch (error) {
            console.error(
                `[wall] fetchWallFeed page=${page} error:`,
                error
            );

            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Server connection error'
            );
        }
    },
    {
        // FlatList.onEndReached can fire multiple times quickly.
        // Only allow the next sequential page to be requested.
        condition: (page = 1, { getState }) => {
            const wall = getState().wall;

            if (!wall) {
                return true;
            }

            if (page === 1) {
                return !wall.isLoading;
            }

            if (
                wall.isLoading ||
                wall.isMoreLoading ||
                !wall.hasMore
            ) {
                return false;
            }

            return page === wall.page + 1;
        },
    }
);

export const fetchPublicProfile = createAsyncThunk(
    'wall/fetchPublicProfile',
    async (userId, { rejectWithValue }) => {
        try {
            const response = await authInstance.get(
                `api/profile/public_profile?user_id=${userId}`
            );

            if (response.status) {
                return response.data;
            }

            return rejectWithValue(response.message);
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Server connection error'
            );
        }
    }
);

export const createBooking = createAsyncThunk(
    'wall/createBooking',
    async (bookingData, { rejectWithValue }) => {
        try {
            const response = await authInstance.post(
                'api/bookings/create',
                bookingData
            );

            if (response.status) {
                return response.data;
            }

            return rejectWithValue(response.message);
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Server connection error'
            );
        }
    }
);

export const fetchProviderBookings = createAsyncThunk(
    'wall/fetchProviderBookings',
    async (status = 'pending', { rejectWithValue }) => {
        try {
            const response = await authInstance.get(
                `api/bookings/provider_list?status=${status}`
            );

            if (response.status) {
                return response.data;
            }

            return rejectWithValue(response.message);
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Failed to load bookings'
            );
        }
    }
);

export const updateBookingStatus = createAsyncThunk(
    'wall/updateBookingStatus',
    async ({ booking_id, status }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post(
                'api/bookings/update_status',
                { booking_id, status }
            );

            if (response.status) {
                return { booking_id, status };
            }

            return rejectWithValue(response.message);
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Failed to update booking'
            );
        }
    }
);

const initialState = {
    feedServices: [],

    selectedProfile: null,
    selectedServices: [],

    // Pagination: 0 means no page has loaded yet.
    page: 0,
    hasMore: true,

    isLoading: false,
    isMoreLoading: false,

    profileLoading: false,
    profileError: null,

    error: null,
};

const wallSlice = createSlice({
    name: 'wall',
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            // Public profile
            .addCase(fetchPublicProfile.pending, (state) => {
                state.profileLoading = true;
                state.profileError = null;
            })
            .addCase(fetchPublicProfile.fulfilled, (state, action) => {
                state.profileLoading = false;
                state.selectedProfile = action.payload.user;
                state.selectedServices = action.payload.services;
            })
            .addCase(fetchPublicProfile.rejected, (state, action) => {
                state.profileLoading = false;
                state.profileError =
                    action.payload || 'Unable to load profile';
            })

            // Wall feed: pending
            .addCase(fetchWallFeed.pending, (state, action) => {
                const requestedPage = action.meta.arg || 1;

                state.error = null;

                if (requestedPage === 1) {
                    state.isLoading = true;
                } else {
                    state.isMoreLoading = true;
                }
            })

            // Wall feed: success
            .addCase(fetchWallFeed.fulfilled, (state, action) => {
                const { data, page } = action.payload;

                state.isLoading = false;
                state.isMoreLoading = false;
                state.error = null;

                if (page === 1) {
                    state.feedServices = data;
                    state.page = 1;
                } else {
                    // Ignore unexpected or out-of-order responses.
                    if (page !== state.page + 1) {
                        console.warn(
                            `[wall] Ignoring unexpected page response: ` +
                            `received=${page}, current=${state.page}`
                        );
                        return;
                    }

                    state.feedServices = [
                        ...state.feedServices,
                        ...data,
                    ];

                    state.page = page;
                }

                // The current API does not provide total or hasMore.
                // An empty page indicates the end of the feed.
                state.hasMore = data.length > 0;
            })

            // Wall feed: failure
            .addCase(fetchWallFeed.rejected, (state, action) => {
                state.isLoading = false;
                state.isMoreLoading = false;

                state.error =
                    action.payload ||
                    action.error?.message ||
                    'Unable to load wall feed';
            });
    },
});

export default wallSlice.reducer;