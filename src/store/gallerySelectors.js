export function selectPhotos(state) {
  return state.gallery.photos;
}

export function selectFolders(state) {
  return state.gallery.folders;
}

export function selectFolderById(state, folderId) {
  return selectFolders(state).find((folder) => folder.id === folderId);
}

export function selectPhotosByFolder(state, folderId) {
  return selectPhotos(state).filter((photo) => photo.folderId === folderId);
}

export function selectPhotoCountByFolder(state, folderId) {
  return selectPhotosByFolder(state, folderId).length;
}
