// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { authInstance } from '../../utils/api';

// const getErrorMessage = (error) =>
//     error?.response?.data?.message ||
//     error?.message ||
//     'Không thể kết nối máy chủ.';

// export const fetchProfile = createAsyncThunk(
//     'profile/fetchProfile',
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.get('/api/profile/get');
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể tải profile.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const updateProfile = createAsyncThunk(
//     'profile/updateProfile',
//     async (profileData, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post('/api/profile/update', profileData);
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể cập nhật profile.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const fetchServices = createAsyncThunk(
//     'profile/fetchServices',
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.get('/api/profile/services');
//             return response?.status
//                 ? (Array.isArray(response.data) ? response.data : [])
//                 : rejectWithValue(response?.message || 'Không thể tải dịch vụ.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const addNewService = createAsyncThunk(
//     'profile/addNewService',
//     async (formData, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post(
//                 '/api/profile/service/create',
//                 formData
//             );
//             console.log('addNewService response:', response);
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể tạo dịch vụ.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const saveServiceWithImage = createAsyncThunk(
//     'profile/saveServiceWithImage',
//     async ({ formData, action = 'update' }, { rejectWithValue }) => {
//         try {
//             const endpoint = action === 'create'
//                 ? '/api/profile/service/create'
//                 : '/api/profile/service/update';

//             const response = await authInstance.post(endpoint, formData);
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể lưu dịch vụ.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const disableService = createAsyncThunk(
//     'profile/disableService',
//     async (serviceId, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post(
//                 '/api/profile/service/disable',
//                 { service_id: serviceId }
//             );
//             return response?.status
//                 ? { serviceId, data: response.data }
//                 : rejectWithValue(response?.message || 'Không thể ẩn dịch vụ.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const uploadAvatar = createAsyncThunk(
//     'profile/uploadAvatar',
//     async (formData, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post(
//                 '/api/profile/upload_avatar',
//                 formData
//             );
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể đổi avatar.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// export const changePassword = createAsyncThunk(
//     'profile/changePassword',
//     async (payload, { rejectWithValue }) => {
//         try {
//             const response = await authInstance.post(
//                 '/api/profile/change_password',
//                 payload
//             );
//             return response?.status
//                 ? response.data
//                 : rejectWithValue(response?.message || 'Không thể đổi mật khẩu.');
//         } catch (error) {
//             return rejectWithValue(getErrorMessage(error));
//         }
//     }
// );

// const initialState = {
//     profileInfo: null,
//     services: [],
//     isLoading: false,
//     error: null,
// };

// const unwrapData = (payload) => payload?.data || payload;

// const profileSlice = createSlice({
//     name: 'profile',
//     initialState,
//     reducers: {
//         clearProfile: () => initialState,
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase('auth/logoutUser/fulfilled', () => initialState)
//             .addCase(fetchProfile.pending, (state) => {
//                 state.error = null;
//             })
//             .addCase(fetchProfile.fulfilled, (state, action) => {
//                 state.profileInfo = action.payload;
//             })
//             .addCase(fetchProfile.rejected, (state, action) => {
//                 state.error = action.payload;
//             })
//             .addCase(updateProfile.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(updateProfile.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.profileInfo = action.payload;
//             })
//             .addCase(updateProfile.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             .addCase(fetchServices.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(fetchServices.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.services = action.payload || [];
//             })
//             .addCase(fetchServices.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             .addCase(addNewService.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(addNewService.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 const service = unwrapData(action.payload);
//                 console.log('addNewService fulfilled, service:', service);
//                 if (service?.id) state.services.unshift(service);
//             })
//             .addCase(addNewService.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             .addCase(saveServiceWithImage.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(saveServiceWithImage.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 const service = unwrapData(action.payload);
//                 if (!service?.id) return;
//                 const index = state.services.findIndex(
//                     (item) => String(item.id) === String(service.id)
//                 );
//                 if (index >= 0) {
//                     state.services[index] = { ...state.services[index], ...service };
//                 } else {
//                     state.services.unshift(service);
//                 }
//             })
//             .addCase(saveServiceWithImage.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             .addCase(disableService.fulfilled, (state, action) => {
//                 const index = state.services.findIndex(
//                     (item) => String(item.id) === String(action.payload.serviceId)
//                 );
//                 if (index >= 0) state.services[index].status = 'disabled';
//             })
//             .addCase(uploadAvatar.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(uploadAvatar.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.profileInfo = unwrapData(action.payload) || state.profileInfo;
//             })
//             .addCase(uploadAvatar.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//             .addCase(changePassword.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(changePassword.fulfilled, (state) => {
//                 state.isLoading = false;
//             })
//             .addCase(changePassword.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             });
//     },
// });

// export const { clearProfile } = profileSlice.actions;
// export default profileSlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authInstance } from '../../utils/api';

const getErrorMessage = (error) =>
    error?.response?.data?.message ||
    error?.message ||
    'Không thể kết nối máy chủ.';

const unwrapData = (payload) => payload?.data || payload;

export const fetchProfile = createAsyncThunk(
    'profile/fetchProfile',
    async (_, { rejectWithValue }) => {
        try {
            const response = await authInstance.get('/api/profile/get');
            return response?.status
                ? unwrapData(response.data)
                : rejectWithValue(response?.message || 'Không thể tải profile.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const updateProfile = createAsyncThunk(
    'profile/updateProfile',
    async (profileData, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/profile/update', profileData);
            return response?.status
                ? unwrapData(response.data)
                : rejectWithValue(response?.message || 'Không thể cập nhật profile.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const uploadAvatar = createAsyncThunk(
    'profile/uploadAvatar',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/profile/upload_avatar', formData);
            return response?.status
                ? unwrapData(response.data)
                : rejectWithValue(response?.message || 'Không thể đổi avatar.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const changePassword = createAsyncThunk(
    'profile/changePassword',
    async (payload, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/profile/change_password', payload);
            return response?.status
                ? response.data
                : rejectWithValue(response?.message || 'Không thể đổi mật khẩu.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const fetchServices = createAsyncThunk(
    'profile/fetchServices',
    async (_, { rejectWithValue }) => {
        try {
            const response = await authInstance.get('/api/profile/services');
            return response?.status
                ? (Array.isArray(response.data) ? response.data : [])
                : rejectWithValue(response?.message || 'Không thể tải dịch vụ.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const addNewService = createAsyncThunk(
    'profile/addNewService',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await authInstance.post('/api/profile/service/create', formData);
            return response?.status
                ? response.data
                : rejectWithValue(response?.message || 'Không thể tạo dịch vụ.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const saveServiceWithImage = createAsyncThunk(
    'profile/saveServiceWithImage',
    async ({ formData, action = 'update' }, { rejectWithValue }) => {
        try {
            const endpoint = action === 'create'
                ? '/api/profile/service/create'
                : '/api/profile/service/update';

            const response = await authInstance.post(endpoint, formData);
            return response?.status
                ? response.data
                : rejectWithValue(response?.message || 'Không thể lưu dịch vụ.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const disableService = createAsyncThunk(
    'profile/disableService',
    async (serviceId, { rejectWithValue }) => {
        try {
            const response = await authInstance.post(
                '/api/profile/service/disable',
                { service_id: serviceId }
            );
            return response?.status
                ? { serviceId, data: response.data }
                : rejectWithValue(response?.message || 'Không thể ẩn dịch vụ.');
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

const initialState = {
    profileInfo: null,
    services: [],
    isLoading: false,
    actionLoading: false,
    error: null,
};

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        clearProfile: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase('auth/logoutUser/fulfilled', () => initialState)
            .addCase(fetchProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.profileInfo = action.payload;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(updateProfile.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.actionLoading = false;
                if (action.payload) {
                    state.profileInfo = action.payload;
                }
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })
            .addCase(uploadAvatar.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(uploadAvatar.fulfilled, (state, action) => {
                state.actionLoading = false;
                if (action.payload) {
                    state.profileInfo = action.payload;
                }
            })
            .addCase(uploadAvatar.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })
            .addCase(changePassword.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(changePassword.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })
            .addCase(fetchServices.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchServices.fulfilled, (state, action) => {
                state.isLoading = false;
                state.services = action.payload || [];
            })
            .addCase(fetchServices.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(addNewService.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(addNewService.fulfilled, (state, action) => {
                state.actionLoading = false;
                const service = unwrapData(action.payload);
                if (service?.id) state.services.unshift(service);
            })
            .addCase(addNewService.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })
            .addCase(saveServiceWithImage.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })
            .addCase(saveServiceWithImage.fulfilled, (state, action) => {
                state.actionLoading = false;
                const service = unwrapData(action.payload);
                if (!service?.id) return;
                const index = state.services.findIndex(
                    (item) => String(item.id) === String(service.id)
                );
                if (index >= 0) {
                    state.services[index] = { ...state.services[index], ...service };
                } else {
                    state.services.unshift(service);
                }
            })
            .addCase(saveServiceWithImage.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload;
            })
            .addCase(disableService.fulfilled, (state, action) => {
                const index = state.services.findIndex(
                    (item) => String(item.id) === String(action.payload.serviceId)
                );
                if (index >= 0) state.services[index].status = 'disabled';
            });
    },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;