

// import React from 'react';
// import { Provider } from 'react-redux';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// import store from './src/store';
// import { LanguageProvider } from './src/i18n/LanguageContext';
// import AppNavigation from './src/navigation/AppNavigation';

// export default function App() {
//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <SafeAreaProvider>
//         <Provider store={store}>
//           <LanguageProvider>
//             <AppNavigation />
//           </LanguageProvider>
//         </Provider>
//       </SafeAreaProvider>
//     </GestureHandlerRootView>
//   );
// }


import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Provider, useDispatch } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import store from './src/store';
import {
  setTokenFromStorage,
  fetchCurrentUser,
  logoutUser,
} from './src/store/slices/authSlice';
import { getToken, removeToken } from './src/utils/asyncStorageHelpers';
import { LanguageProvider } from './src/i18n/LanguageContext';
import AppNavigation from './src/navigation/AppNavigation';

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

function MainApp() {
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;

    const bootstrapAsync = async () => {
      try {
        const token = await getToken();
        if (!token || !isMounted) return;

        // Khôi phục token vào Redux trước để interceptor sử dụng
        dispatch(setTokenFromStorage(token));

        // Đồng bộ lại thông tin user từ server
        const resultAction = await dispatch(fetchCurrentUser());

        // Nếu token không hợp lệ / hết hạn trên server thì dọn dẹp và đăng xuất
        if (isMounted && fetchCurrentUser.rejected.match(resultAction)) {
          await removeToken();
          dispatch(logoutUser());
        }
      } catch (e) {
        console.error('Failed to bootstrap app:', e);
      }
    };

    bootstrapAsync();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return <AppNavigation />;
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <Provider store={store}>
          <LanguageProvider>
            <MainApp />
          </LanguageProvider>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}