// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { authInstance } from '../../utils/api';

// // Thunk lấy thông tin chi tiết dịch vụ dựa vào service_id
// export const fetchServiceDetail = createAsyncThunk(
//     'service/fetchServiceDetail',
//     async (serviceId, { rejectWithValue }) => {
//         try {
//             // Thay đổi endpoint API cho khớp với backend của bạn (ví dụ: api/services/detail hoặc api/services/{id})
//             const response = await authInstance.get(`api/services/detail?service_id=${serviceId}`);
//             if (response.status) {
//                 return response.data; // Trả về object thông tin chi tiết của service
//             } else {
//                 return rejectWithValue(response.message || 'Không thể lấy thông tin dịch vụ');
//             }
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối máy chủ');
//         }
//     }
// );

// const serviceSlice = createSlice({
//     name: 'service',
//     initialState: {
//         currentService: null,
//         isLoading: false,
//         error: null,
//     },
//     reducers: {
//         // Clear dữ liệu cũ khi thoát màn hình chi tiết nếu cần
//         clearServiceDetail: (state) => {
//             state.currentService = null;
//             state.error = null;
//         }
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(fetchServiceDetail.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(fetchServiceDetail.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.currentService = action.payload;
//             })
//             .addCase(fetchServiceDetail.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             });
//     }
// });

// export const { clearServiceDetail } = serviceSlice.actions;
// export default serviceSlice.reducer;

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

            console.log(
                '[fetchServiceDetail] API response:',
                response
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
            console.error(
                '[fetchServiceDetail] Error:',
                error
            );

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