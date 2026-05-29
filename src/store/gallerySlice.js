import { createSlice } from '@reduxjs/toolkit';

const gallerySlice = createSlice({
  name: 'gallery',
  initialState: {
    photos: [],
    folders: [
      { id: 'favorites', name: 'Favoris', createdAt: new Date().toISOString() },
      { id: 'travel', name: 'Voyage', createdAt: new Date().toISOString() }
    ]
  },
  reducers: {
    addPhoto(state, action) {
      state.photos.unshift(action.payload);
    },
    deletePhoto(state, action) {
      state.photos = state.photos.filter((photo) => photo.id !== action.payload);
    },
    addFolder(state, action) {
      state.folders.push(action.payload);
    },
    deleteFolder(state, action) {
      state.folders = state.folders.filter((folder) => folder.id !== action.payload);
      state.photos = state.photos.map((photo) =>
        photo.folderId === action.payload ? { ...photo, folderId: null } : photo
      );
    },
    addPhotoToFolder(state, action) {
      const { photoId, folderId } = action.payload;
      const photo = state.photos.find((item) => item.id === photoId);

      if (photo && !photo.folderId) {
        photo.folderId = folderId;
      }
    },
    removePhotoFromFolder(state, action) {
      const photo = state.photos.find((item) => item.id === action.payload);

      if (photo) {
        photo.folderId = null;
      }
    }
  }
});

export const {
  addPhoto,
  deletePhoto,
  addFolder,
  deleteFolder,
  addPhotoToFolder,
  removePhotoFromFolder
} = gallerySlice.actions;

export default gallerySlice.reducer;
