import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

const errorMessage = (error) =>
    error?.response?.data?.message ||
    error?.message ||
    'Lỗi kết nối máy chủ.';

export const fetchProviderBookings = createAsyncThunk(
    'booking/fetchProviderBookings',
    async (status = 'pending', { rejectWithValue }) => {
        try {
            const response = await authInstance.get('/api/bookings/provider_list', {
                params: { status },
            });
            return response?.status
                ? (Array.isArray(response.data) ? response.data : [])
                : rejectWithValue(response?.message || 'Không thể tải danh sách đơn.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const updateBookingStatusThunk = createAsyncThunk(
    'booking/updateBookingStatus',
    async ({ booking_id, status }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/update_status', {
                booking_id,
                status,
            });
            return response?.status
                ? { booking_id, status, message: response.message }
                : rejectWithValue(response?.message || 'Không thể cập nhật đơn.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const fetchCustomerBookings = createAsyncThunk(
    'booking/fetchCustomerBookings',
    async (_, { rejectWithValue }) => {
        try {
            const response = await authInstance.get('/api/bookings/customer_list');
            return response?.status
                ? (Array.isArray(response.data) ? response.data : [])
                : rejectWithValue(response?.message || 'Không thể tải lịch sử đặt dịch vụ.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const cancelCustomerBooking = createAsyncThunk(
    'booking/cancelCustomerBooking',
    async ({ booking_id, reason_code = 'customer_request', note = '' }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/cancel', {
                booking_id,
                reason_code,
                note,
            });
            return response?.status
                ? { booking_id, message: response.message }
                : rejectWithValue(response?.message || 'Không thể hủy đơn.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);


export const cancelProviderBooking = createAsyncThunk(
    'booking/cancelProviderBooking',
    async ({ booking_id, reason_code = 'provider_request', note = '' }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/cancel', {
                booking_id,
                reason_code,
                note,
            });
            return response?.status
                ? { booking_id, message: response.message }
                : rejectWithValue(response?.message || 'Không thể hủy đơn.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const fetchBookingDetail = createAsyncThunk(
    'booking/fetchBookingDetail',
    async (booking_id, { rejectWithValue }) => {
        try {
            const response = await authInstance.get('/api/bookings/detail', {
                params: { booking_id },
            });
            return response?.status
                ? response.data
                : rejectWithValue(response?.message || 'Không thể tải chi tiết đơn.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

// Existing API path is named customer_finish, but backend correctly authorizes Provider only.
export const customerFinishBooking = createAsyncThunk(
    'booking/providerCompleteBooking',
    async (booking_id, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/customer_finish', {
                booking_id,
            });
            return response?.status
                ? { booking_id, data: response.data, message: response.message }
                : rejectWithValue(response?.message || 'Không thể hoàn thành dịch vụ.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const submitCustomerPayment = createAsyncThunk(
    'booking/submitCustomerPayment',
    async ({ booking_id, payment_method, actual_amount, note = '', bill_image = null }, { rejectWithValue }) => {
        try {
            const formData = new FormData();
            formData.append('booking_id', String(booking_id));
            formData.append('status', 'payment_submitted');
            formData.append('payment_method', payment_method);
            formData.append('actual_amount', String(actual_amount));
            formData.append('note', note);

            if (bill_image?.uri) {
                const filename = bill_image.fileName ||
                    bill_image.uri.split('/').pop() ||
                    'payment-receipt.jpg';
                const extension = (filename.split('.').pop() || 'jpg').toLowerCase();
                const mime = extension === 'jpg' ? 'image/jpeg' : `image/${extension}`;

                formData.append('bill_image', {
                    uri: bill_image.uri,
                    name: filename,
                    type: bill_image.mimeType || mime,
                });
            }

            const response = await authInstance.post(
                '/api/bookings/update_status',
                formData
            );

            return response?.status
                ? { booking_id, message: response.message }
                : rejectWithValue(response?.message || 'Không thể gửi thông tin thanh toán.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const providerConfirmPayment = createAsyncThunk(
    'booking/providerConfirmPayment',
    async (booking_id, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/provider_confirm_payment', {
                booking_id,
            });
            return response?.status
                ? { booking_id, message: response.message }
                : rejectWithValue(response?.message || 'Không thể xác nhận thanh toán.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

export const reportBookingIssue = createAsyncThunk(
    'booking/reportBookingIssue',
    async ({ booking_id, report_type = 'other', reason_code, note = '' }, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/bookings/report_issue', {
                booking_id,
                report_type,
                reason_code,
                note,
            });
            return response?.status
                ? { booking_id, message: response.message }
                : rejectWithValue(response?.message || 'Không thể gửi báo cáo.');
        } catch (error) {
            return rejectWithValue(errorMessage(error));
        }
    }
);

const initialState = {
    providerBookings: [],
    customerBookings: [],
    currentBooking: null,
    isLoading: false,
    actionLoading: false,
    error: null,
};

const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        clearBookingState: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase('auth/logoutUser/fulfilled', () => initialState)
            .addCase(fetchProviderBookings.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProviderBookings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.providerBookings = action.payload;
            })
            .addCase(fetchProviderBookings.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(fetchCustomerBookings.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCustomerBookings.fulfilled, (state, action) => {
                state.isLoading = false;
                state.customerBookings = action.payload;
            })
            .addCase(fetchCustomerBookings.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(fetchBookingDetail.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchBookingDetail.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentBooking = action.payload;
            })
            .addCase(fetchBookingDetail.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addMatcher(
                (action) => [
                    updateBookingStatusThunk,
                    cancelCustomerBooking,
                    cancelProviderBooking,
                    customerFinishBooking,
                    submitCustomerPayment,
                    providerConfirmPayment,
                    reportBookingIssue,
                ].some((thunk) => thunk.pending.match(action)),
                (state) => {
                    state.actionLoading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) => [
                    updateBookingStatusThunk,
                    cancelCustomerBooking,
                    cancelProviderBooking,
                    customerFinishBooking,
                    submitCustomerPayment,
                    providerConfirmPayment,
                    reportBookingIssue,
                ].some((thunk) => thunk.fulfilled.match(action)),
                (state) => {
                    state.actionLoading = false;
                }
            )
            .addMatcher(
                (action) => [
                    updateBookingStatusThunk,
                    cancelCustomerBooking,
                    cancelProviderBooking,
                    customerFinishBooking,
                    submitCustomerPayment,
                    providerConfirmPayment,
                    reportBookingIssue,
                ].some((thunk) => thunk.rejected.match(action)),
                (state, action) => {
                    state.actionLoading = false;
                    state.error = action.payload || action.error?.message;
                }
            );
    },
});

export const { clearBookingState } = bookingSlice.actions;
export default bookingSlice.reducer;
