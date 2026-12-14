import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

export const createWallPost = createAsyncThunk(
    'news/createWallPost',
    async ({ formData, preview }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post(
                '/api/wall/create_post',
                formData
            );

            if (!response?.status) {
                return rejectWithValue(response?.message || 'Không thể đăng bài.');
            }

            return {
                ...(preview || {}),
                id: response.data?.id,
            };
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message ||
                error?.message ||
                'Lỗi kết nối máy chủ.'
            );
        }
    }
);

const newsSlice = createSlice({
    name: 'news',
    initialState: {
        // The current API route list has no endpoint for retrieving a user's post history.
        // Newly created posts are kept in this session until that API is added.
        myPosts: [],
        isLoading: false,
        error: null,
    },
    reducers: {
        clearMyPosts: (state) => {
            state.myPosts = [];
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase('auth/logoutUser/fulfilled', () => ({
                myPosts: [],
                isLoading: false,
                error: null,
            }))
            .addCase(createWallPost.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(createWallPost.fulfilled, (state, action) => {
                state.isLoading = false;
                state.myPosts.unshift(action.payload);
            })
            .addCase(createWallPost.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error?.message;
            });
    },
});

export const { clearMyPosts } = newsSlice.actions;
export default newsSlice.reducer;
