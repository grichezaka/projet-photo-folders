import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import galleryReducer from './gallerySlice';

const persistConfig = {
  key: 'photo-folders-gallery',
  storage: AsyncStorage
};

export const store = configureStore({
  reducer: {
    gallery: persistReducer(persistConfig, galleryReducer)
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export const persistor = persistStore(store);
