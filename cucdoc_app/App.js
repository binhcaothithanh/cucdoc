import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import store from './src/store';
import { setTokenFromStorage, fetchCurrentUser, logoutUser } from './src/store/slices/authSlice';
import { getToken, removeToken } from './src/utils/asyncStorageHelpers';
import AppNavigation from './src/navigation/AppNavigation';

function MainApp() {
  const dispatch = useDispatch();

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const token = await getToken();
        if (token) {
          // 1. Khôi phục token vào Redux trước để các Interceptor có cái mà dùng
          dispatch(setTokenFromStorage(token));
          
          // 2. Gọi API lấy lại thông tin userInfo dựa trên token đó
          const resultAction = await dispatch(fetchCurrentUser());
          console.log('fetchCurrentUser resultAction:', resultAction);
          // Nếu token chết/hết hạn trên server, tự động xóa token và đá về Login
          if (fetchCurrentUser.rejected.match(resultAction)) {
            await removeToken();
            dispatch(logoutUser());
          }
        }
      } catch (e) {
        console.error('Failed to bootstrap app', e);
      }
    };

    bootstrapAsync();
  }, [dispatch]);

  return <AppNavigation />;
}

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}