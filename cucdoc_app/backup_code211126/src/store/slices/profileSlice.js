import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

export const fetchProfile = createAsyncThunk(
    'profile/fetchProfile',
    async (user_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.get(`/api/profile/get?user_id=${user_id}`);
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue('Lỗi kết nối server');
        }
    }
);

export const fetchServices = createAsyncThunk(
    'profile/fetchServices',
    async (provider_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.get(`/api/profile/services?provider_id=${provider_id}`);
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue('Lỗi kết nối server');
        }
    }
);

export const saveServiceWithImage = createAsyncThunk(
    'profile/saveServiceWithImage',
    async (formData, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('/api/profile/save_service_with_image', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue('Lỗi kết nối server');
        }
    }
);

// Thêm vào profileSlice.js của bạn
export const addNewService = createAsyncThunk(
    'profile/addNewService',
    async (formData, { rejectWithValue }) => {
        try {
            // API riêng biệt cho việc tạo mới dịch vụ có hỗ trợ upload ảnh
            const res = await authInstance.post('/api/services/create', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

const profileSlice = createSlice({
    name: 'profile',
    initialState: {
        profileInfo: null,
        services: [],
        isLoading: false,
        error: null,
    },
    reducers: {
        // Thêm action này để làm sạch state khi user logout
        clearProfile: (state) => {
            state.services = [];
            state.isLoading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.profileInfo = action.payload;
            })
            .addCase(fetchServices.fulfilled, (state, action) => {
                state.isLoading = false;
                state.services = action.payload;
            })
            .addCase(saveServiceWithImage.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(saveServiceWithImage.fulfilled, (state, action) => {
                state.isLoading = false;

                // action.payload từ API trả về có dạng: { status: true, message: '...', data: { id: ..., images: ... } }
                // Hoặc nếu backend trả về service object trực tiếp, bạn xử lý tương ứng ở đây:
                const savedService = action.payload.data || action.payload;

                const index = state.services.findIndex(s => s.id == savedService.id);
                if (index !== -1) {
                    // Nếu đã tồn tại -> Cập nhật (Edit) vào đúng vị trí kèm ảnh mới được rename
                    state.services[index] = { ...state.services[index], ...savedService };
                } else {
                    // Nếu là tạo mới -> Thêm trực tiếp vào đầu/cuối mảng state hiện có
                    state.services.unshift(savedService);
                }
            })
            .addCase(saveServiceWithImage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(addNewService.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addNewService.fulfilled, (state, action) => {
                state.isLoading = false;
                const newService = action.payload.data || action.payload;
                // Thêm mới dịch vụ vào đầu danh sách state
                state.services.unshift(newService);
            })
            .addCase(addNewService.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});
export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;