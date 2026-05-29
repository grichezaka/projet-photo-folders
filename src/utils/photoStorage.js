import * as FileSystem from 'expo-file-system/legacy';

const PHOTO_DIRECTORY = `${FileSystem.documentDirectory}photos/`;

export async function ensurePhotoDirectory() {
  const info = await FileSystem.getInfoAsync(PHOTO_DIRECTORY);

  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(PHOTO_DIRECTORY, { intermediates: true });
  }
}

export async function savePhotoFile(cacheUri) {
  await ensurePhotoDirectory();

  const fileName = `photo-${Date.now()}.jpg`;
  const destination = `${PHOTO_DIRECTORY}${fileName}`;

  // La photo prise par la caméra est copiée hors du cache pour rester disponible.
  await FileSystem.copyAsync({ from: cacheUri, to: destination });

  return destination;
}

export async function deletePhotoFile(uri) {
  const info = await FileSystem.getInfoAsync(uri);

  if (info.exists) {
    await FileSystem.deleteAsync(uri);
  }
}
