// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { authInstance } from '../../utils/api'; // Hoặc đường dẫn tới file api chuẩn của bạn

// // Thunk lấy danh sách đơn đặt lịch của provider theo trạng thái
// export const fetchProviderBookings = createAsyncThunk(
//     'booking/fetchProviderBookings',
//     async (status = 'pending', { rejectWithValue }) => {
//         try {
//             const res = await authInstance.get(`api/bookings/provider_list?status=${status}`);
//             return res.status ? res.data : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// // Thunk cập nhật trạng thái đơn (Accept/Deny)
// export const updateBookingStatusThunk = createAsyncThunk(
//     'booking/updateBookingStatus',
//     async ({ booking_id, status }, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('api/bookings/update_status', { booking_id, status });
//             return res.status ? { booking_id, status } : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// // Thunk lấy lịch sử đặt lịch của khách hàng
// export const fetchCustomerBookings = createAsyncThunk(
//     'booking/fetchCustomerBookings',
//     async (_, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.get('api/bookings/customer_list');
//             return res.status ? res.data : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// // Thunk khách hàng hủy đơn
// export const cancelCustomerBooking = createAsyncThunk(
//     'booking/cancelCustomerBooking',
//     async (booking_id, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('api/bookings/cancel', { booking_id });
//             return res.status ? booking_id : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// export const fetchBookingDetail = createAsyncThunk(
//     'booking/fetchBookingDetail',
//     async (booking_id, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.get(`api/bookings/detail?booking_id=${booking_id}`);
//             console.log('fetchBookingDetail API response:', res);
//             return res.data.status ? res.data : rejectWithValue(res.data.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );


// export const customerFinishBooking = createAsyncThunk(
//     'booking/customerFinishBooking',
//     async (booking_id, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('api/bookings/customer_finish', { booking_id });
//             return res.status ? res.data : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// export const providerConfirmPayment = createAsyncThunk(
//     'booking/providerConfirmPayment',
//     async (booking_id, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('api/bookings/provider_confirm_payment', { booking_id });
//             return res.status ? booking_id : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// export const reportBookingIssue = createAsyncThunk(
//     'booking/reportBookingIssue',
//     async ({ booking_id, reason }, { rejectWithValue }) => {
//         try {
//             const res = await authInstance.post('api/bookings/report_issue', { booking_id, reason });
//             return res.status ? booking_id : rejectWithValue(res.message);
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
//         }
//     }
// );

// const bookingSlice = createSlice({
//     name: 'booking',
//     initialState: {
//         providerBookings: [],
//         customerBookings: [],
//         isLoading: false,
//         error: null,
//     },
//     reducers: {
//         clearBookingState: (state) => {
//             state.providerBookings = [];
//             state.isLoading = false;
//             state.error = null;
//         }
//     },
//     extraReducers: (builder) => {
//         builder
//             // Fetch Provider Bookings
//             .addCase(fetchProviderBookings.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(fetchProviderBookings.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.providerBookings = action.payload || [];
//             })
//             .addCase(fetchProviderBookings.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             // Update Booking Status
//             .addCase(updateBookingStatusThunk.fulfilled, (state, action) => {
//                 const { booking_id, status } = action.payload;
//                 // Cập nhật ngay trong local state nếu cần, hoặc dựa vào việc fetch lại từ component
//             })
//             // Fetch Customer Bookings
//             .addCase(fetchCustomerBookings.pending, (state) => {
//                 state.isLoading = true;
//             })
//             .addCase(fetchCustomerBookings.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.customerBookings = action.payload || [];
//             })
//             .addCase(fetchCustomerBookings.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             });
//     },
// });

// export const { clearBookingState } = bookingSlice.actions;
// export default bookingSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

// Thunk lấy danh sách đơn đặt lịch của provider theo trạng thái
export const fetchProviderBookings = createAsyncThunk(
    'booking/fetchProviderBookings',
    async (status = 'pending', { rejectWithValue }) => {
        try {
            const res = await authInstance.get(`api/bookings/provider_list?status=${status}`);
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk cập nhật trạng thái đơn (Accept/Deny)
export const updateBookingStatusThunk = createAsyncThunk(
    'booking/updateBookingStatus',
    async ({ booking_id, status }, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('api/bookings/update_status', { booking_id, status });
            return res.status ? { booking_id, status } : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk lấy lịch sử đặt lịch của khách hàng
export const fetchCustomerBookings = createAsyncThunk(
    'booking/fetchCustomerBookings',
    async (_, { rejectWithValue }) => {
        try {
            const res = await authInstance.get('api/bookings/customer_list');
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk khách hàng hủy đơn
export const cancelCustomerBooking = createAsyncThunk(
    'booking/cancelCustomerBooking',
    async (booking_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('api/bookings/cancel', { booking_id });
            return res.status ? booking_id : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

// Thunk lấy chi tiết 1 booking (Trả thẳng về đối tượng data bên trong)
export const fetchBookingDetail = createAsyncThunk(
    'booking/fetchBookingDetail',
    async (booking_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.get(`api/bookings/detail?booking_id=${booking_id}`);
            // console.log('fetchBookingDetail API response:', res);
            return res.status ? res.data : rejectWithValue(res.data.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

export const customerFinishBooking = createAsyncThunk(
    'booking/customerFinishBooking',
    async (booking_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('api/bookings/customer_finish', { booking_id });
            return res.status ? res.data : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

export const providerConfirmPayment = createAsyncThunk(
    'booking/providerConfirmPayment',
    async (booking_id, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('api/bookings/provider_confirm_payment', { booking_id });
            return res.status ? booking_id : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

export const reportBookingIssue = createAsyncThunk(
    'booking/reportBookingIssue',
    async ({ booking_id, reason }, { rejectWithValue }) => {
        try {
            const res = await authInstance.post('api/bookings/report_issue', { booking_id, reason });
            return res.status ? booking_id : rejectWithValue(res.message);
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Lỗi kết nối server');
        }
    }
);

const bookingSlice = createSlice({
    name: 'booking',
    initialState: {
        providerBookings: [],
        customerBookings: [],
        currentBooking: null, // Bổ sung để màn hình detail nhận diện
        isLoading: false,     // Dùng cho fetch list / detail chung
        actionLoading: false, // Dùng cho các nút bấm hành động (Accept, Confirm Payment...)
        error: null,
    },
    reducers: {
        clearBookingState: (state) => {
            state.providerBookings = [];
            state.currentBooking = null;
            state.isLoading = false;
            state.actionLoading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Provider Bookings
            .addCase(fetchProviderBookings.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProviderBookings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.providerBookings = action.payload || [];
            })
            .addCase(fetchProviderBookings.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Fetch Booking Detail
            .addCase(fetchBookingDetail.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchBookingDetail.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentBooking = action.payload; // Lưu chi tiết đơn vào đây
            })
            .addCase(fetchBookingDetail.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Action Loading chung cho các thao tác nút bấm (Accept, Xác nhận thanh toán)
            .addCase(updateBookingStatusThunk.pending, (state) => { state.actionLoading = true; })
            .addCase(updateBookingStatusThunk.fulfilled, (state) => { state.actionLoading = false; })
            .addCase(updateBookingStatusThunk.rejected, (state) => { state.actionLoading = false; })

            .addCase(providerConfirmPayment.pending, (state) => { state.actionLoading = true; })
            .addCase(providerConfirmPayment.fulfilled, (state) => { state.actionLoading = false; })
            .addCase(providerConfirmPayment.rejected, (state) => { state.actionLoading = false; })

            // Fetch Customer Bookings
            .addCase(fetchCustomerBookings.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchCustomerBookings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.customerBookings = action.payload || [];
            })
            .addCase(fetchCustomerBookings.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { clearBookingState } = bookingSlice.actions;
export default bookingSlice.reducer;