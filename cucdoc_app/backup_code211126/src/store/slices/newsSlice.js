import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axiosInstance from '../../services/axiosInstance'; // Hoặc api client của bạn
import { authInstance } from '../../utils/api';

// Thunk lấy danh sách bài post của tôi
export const fetchMyPosts = createAsyncThunk(
    'news/fetchMyPosts',
    async (userId, { rejectWithValue }) => {
        try {
            console.log('Fetching my posts for userId:', userId);
            const response = await authInstance.get(`api/news/my_posts?user_id=${userId}`);
            console.log('fetchMyPosts API response:', response.data.status);
            if (response.status) {
                return response.data;
            }
            return rejectWithValue(response.data.message);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    } 
);

// Thunk tạo bài post mới của tôi
// export const createMyPost = createAsyncThunk(
//     'news/createMyPost',
//     async (formData, { rejectWithValue }) => {
//         try {
//             const response = await axiosInstance.post('/news/create', formData, {
//                 headers: { 'Content-Type': 'multipart/form-data' },
//             });
//             if (response.data.status) {
//                 return response.data.data;
//             }
//             return rejectWithValue(response.data.message);
//         } catch (error) {
//             return rejectWithValue(error.message);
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

const newsSlice = createSlice({
    name: 'news',
    initialState: {
        myPosts: [],
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch My Posts
            .addCase(fetchMyPosts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchMyPosts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.myPosts = action.payload;
            })
            .addCase(fetchMyPosts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Create My Post
            .addCase(createWallPost.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(createWallPost.fulfilled, (state, action) => {
                state.isLoading = false;
                // Add the new post to the top of the list
                state.myPosts.unshift(action.payload);
            })
            .addCase(createWallPost.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export default newsSlice.reducer;