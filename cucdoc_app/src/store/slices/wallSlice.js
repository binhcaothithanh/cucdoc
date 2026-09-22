import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

// Thunk lấy danh sách News Feed
export const fetchWallFeed = createAsyncThunk(
    'wall/fetchWallFeed',
    async (_, { rejectWithValue }) => {
        try {
            const res = await authInstance.get('/api/wall/feed');
            console.log('fetchWallFeed API response:', res);
            if (res.status) {
                return res.data;
            } else {
                return rejectWithValue(res.data.message);
            }
        } catch (error) {
            return rejectWithValue(error.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk tạo bài Post mới
// export const createWallPost = createAsyncThunk(
//     'wall/createWallPost',
//     async (formData, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('/api/wall/create_post', formData, {
//                 headers: { 'Content-Type': 'multipart/form-data' },
//             });
//             console.log('createWallPost API response:', res);
//             if (res.status) {
//                 return res;
//             } else {
//                 return rejectWithValue(res.message);
//             }
//         } catch (error) {
//             return rejectWithValue(error.message || 'Lỗi kết nối server');
//         }
//     }
// );

export const createWallPost = createAsyncThunk(
    'wall/createWallPost',
    async (formData, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('/api/wall/create_post', formData);
            console.log('createWallPost API response:', res);

            if (res.status) {
                // Return the newly created post object
                return res.data;
            } else {
                return rejectWithValue(res.message);
            }
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || error.message || 'Lỗi kết nối server');
        }
    }
);

const wallSlice = createSlice({
    name: 'wall',
    initialState: {
        feedServices: [],
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWallFeed.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchWallFeed.fulfilled, (state, action) => {
                state.isLoading = false;
                state.feedServices = action.payload;
            })
            .addCase(fetchWallFeed.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(createWallPost.fulfilled, (state, action) => {
                state.isLoading = false;
                if (action.payload) {
                    // Add the new item to the very top of the feed list
                    state.feedServices.unshift(action.payload);
                }
            });

    }
});

export default wallSlice.reducer;