
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

export const fetchServiceDetail = createAsyncThunk(
    'service/fetchServiceDetail',
    async (serviceId, { rejectWithValue }) => {
        try {
            if (!serviceId) {
                return rejectWithValue('Thiếu service_id');
            }

            const response = await authInstance.get(
                'api/services/detail',
                {
                    params: { service_id: serviceId },
                }
            );

            if (!response?.status) {
                return rejectWithValue(
                    response?.message ||
                    'Không thể lấy thông tin dịch vụ'
                );
            }

            if (
                !response.data ||
                typeof response.data !== 'object'
            ) {
                return rejectWithValue(
                    'API không trả về dữ liệu dịch vụ hợp lệ'
                );
            }

            return {
                serviceId: String(serviceId),
                service: response.data,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Lỗi kết nối máy chủ'
            );
        }
    }
);

const initialState = {
    currentService: null,
    currentServiceId: null,
    currentRequestId: null,
    isLoading: false,
    error: null,
};

const serviceSlice = createSlice({
    name: 'service',
    initialState,

    reducers: {
        clearServiceDetail: (state) => {
            state.currentService = null;
            state.currentServiceId = null;
            state.currentRequestId = null;
            state.isLoading = false;
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase('auth/logoutUser/fulfilled', () => initialState)
            .addCase(fetchServiceDetail.pending, (state, action) => {
                state.currentService = null;
                state.currentServiceId = String(action.meta.arg);
                state.currentRequestId = action.meta.requestId;
                state.isLoading = true;
                state.error = null;
            })

            .addCase(fetchServiceDetail.fulfilled, (state, action) => {
                if (
                    state.currentRequestId !== action.meta.requestId
                ) {
                    return;
                }

                state.currentService = action.payload.service;
                state.currentServiceId = action.payload.serviceId;
                state.currentRequestId = null;
                state.isLoading = false;
                state.error = null;
            })

            .addCase(fetchServiceDetail.rejected, (state, action) => {
                if (
                    state.currentRequestId !== action.meta.requestId
                ) {
                    return;
                }

                state.currentRequestId = null;
                state.isLoading = false;
                state.error =
                    action.payload ||
                    action.error?.message ||
                    'Không thể lấy thông tin dịch vụ';
            });
    },
});

export const { clearServiceDetail } = serviceSlice.actions;
export default serviceSlice.reducer;