import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import profileReducer from './slices/profileSlice';
import wallReducer from './slices/wallSlice'; // Import wallReducer
import newsReducer from './slices/newsSlice'; // Import newsReducer
import bookingReducer from './slices/bookingSlice'; // Import bookingReducer
import serviceReducer from './slices/serviceSlice'; // Import serviceReducer
import { injectStore } from '../utils/api';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        profile: profileReducer,
        wall: wallReducer, // Thêm wallReducer vào store
        news: newsReducer, // Thêm newsReducer vào store
        booking: bookingReducer, // Thêm bookingReducer vào store
        service: serviceReducer, // Thêm serviceReducer vào store
        // Các slice khác sẽ thêm ở các step sau...
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

// Inject store vào file api.js để interceptor đọc được state
injectStore(store);

export default store;