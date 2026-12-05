import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { instance, authInstance } from '../../utils/api';
import { saveToken, removeToken } from '../../utils/asyncStorageHelpers';

// Thunk Đăng ký (Dùng instance từ api.js, vì interceptors đã tự động trả về response.data)
export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await instance.post('/api/auth/register', userData);
            if (response.status) {
                return response;
            } else {
                return rejectWithValue(response.message);
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk Đăng nhập
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await instance.post('/api/auth/login', credentials);
            if (response.status) {
                const { access_token } = response.data;
                // Lưu token vào AsyncStorage
                await saveToken(access_token);
                console.log('response after login:', response.data);
                return response.data; // Trả về thông tin user & token
            } else {
                return rejectWithValue(response.message);
            }
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message || 'Lỗi kết nối server');
        }
    }
);


export const updateProviderStatus = createAsyncThunk(
    'auth/updateProviderStatus',
    async ({ status }, { rejectWithValue }) => {
        try {
            // Sends { status: newStatus } in JSON body
            // Note: Use '/auth/updatestatus' since baseURL already includes '/api'
            const res = await authInstance.put('/api/auth/updatestatus', { status });
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error?.response?.data?.message || 'Token hết hạn hoặc lỗi kết nối');
        }
    }
);
export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchCurrentUser',
    async (_, { rejectWithValue }) => {
        try {
            // Dùng authInstance vì nó đã tự đính kèm token từ Redux hoặc AsyncStorage
            const res = await authInstance.get('/api/auth/me'); // Hoặc endpoint lấy profile của bạn
            console.log('fetchCurrentUser response:', res);
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue('Token hết hạn hoặc lỗi kết nối');
        }
    }
);

// Thunk Đăng xuất
export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async () => {
        await removeToken();
        return null;
    }
);

const initialState = {
    token: null,
    userInfo: null,
    isLoading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setTokenFromStorage: (state, action) => {
            state.token = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log('Login fulfilled action payload:', action.payload);
                state.token = action.payload.access_token;
                state.userInfo = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Register
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(updateProviderStatus.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateProviderStatus.fulfilled, (state, action) => {
                state.isLoading = false;
                // Cập nhật trạng thái mới vào userInfo trong Redux
                if (state.userInfo) {
                    state.userInfo.status = action.payload.status;
                }
            })
            .addCase(updateProviderStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.token = null;
                state.userInfo = null;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.userInfo = action.payload; // Gán data trả về từ API /api/auth/me vào userInfo
            })
            .addCase(fetchCurrentUser.rejected, (state) => {
                state.token = null;
                state.userInfo = null;
            });
    },
});

export const { setTokenFromStorage, clearError } = authSlice.actions;
export default authSlice.reducer;