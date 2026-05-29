import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Panel from '../components/Panel';
import PhotoGrid from '../components/PhotoGrid';
import PrimaryButton from '../components/PrimaryButton';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import { addPhotoToFolder, deletePhoto } from '../store/gallerySlice';
import { selectFolderById, selectFolders, selectPhotos } from '../store/gallerySelectors';
import { colors } from '../styles/theme';
import { deletePhotoFile } from '../utils/photoStorage';

export default function GalleryScreen() {
  const dispatch = useDispatch();
  const photos = useSelector(selectPhotos);
  const folders = useSelector(selectFolders);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedFolderId, setSelectedFolderId] = useState(null);

  const selectedFolder = useSelector((state) => selectFolderById(state, selectedFolderId));
  const currentFolder = useSelector((state) => selectFolderById(state, selectedPhoto?.folderId));

  function openPhoto(photo) {
    setSelectedPhoto(photo);
    setSelectedFolderId(null);
  }

  function addToFolder() {
    if (!selectedPhoto || !selectedFolderId) {
      return;
    }

    dispatch(addPhotoToFolder({ photoId: selectedPhoto.id, folderId: selectedFolderId }));

    // Le state local du modal est mis a jour pour bloquer un deuxieme ajout immediat.
    setSelectedPhoto({ ...selectedPhoto, folderId: selectedFolderId });
    Alert.alert('Photo ajoutee', `La photo a ete ajoutee dans ${selectedFolder?.name}.`);
  }

  async function removePhoto() {
    if (!selectedPhoto) {
      return;
    }

    try {
      await deletePhotoFile(selectedPhoto.uri);
    } catch (error) {
      // La suppression du state reste faite meme si le fichier local a deja disparu.
    }

    dispatch(deletePhoto(selectedPhoto.id));
    setSelectedPhoto(null);
  }

  function confirmDelete() {
    Alert.alert('Supprimer la photo', 'Cette action supprimera la photo de la galerie.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: removePhoto }
    ]);
  }

  return (
    <Screen>
      <SectionTitle title="All pictures" subtitle="Toutes les photos prises depuis la camera." />

      <Panel>
        <PhotoGrid
          photos={photos}
          onPressPhoto={openPhoto}
          emptyText="Aucune photo pour le moment. Va dans Camera pour en prendre une."
        />
      </Panel>

      <Modal visible={Boolean(selectedPhoto)} animationType="slide" onRequestClose={() => setSelectedPhoto(null)}>
        <Screen>
          <View style={styles.modalHeader}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedPhoto(null)}>
              <Ionicons name="chevron-back" size={22} color={colors.text} />
              <Text style={styles.closeText}>Pictures</Text>
            </TouchableOpacity>
          </View>

          {selectedPhoto ? (
            <>
              <Image source={{ uri: selectedPhoto.uri }} style={styles.preview} />

              <Panel style={styles.detailPanel}>
                <SectionTitle
                  title="Selected picture"
                  subtitle={
                    currentFolder
                      ? `Cette photo est deja dans le folder ${currentFolder.name}.`
                      : 'Select folder puis Add pour classer la photo.'
                  }
                />

                <View style={styles.folderList}>
                  {folders.map((folder) => {
                    const isActive = selectedFolderId === folder.id;

                    return (
                      <TouchableOpacity
                        key={folder.id}
                        style={[styles.folderChip, isActive && styles.folderChipActive]}
                        onPress={() => setSelectedFolderId(folder.id)}
                        disabled={Boolean(selectedPhoto.folderId)}
                      >
                        <Ionicons
                          name={isActive ? 'folder' : 'folder-outline'}
                          size={18}
                          color={isActive ? '#ffffff' : colors.accentLight}
                        />
                        <Text style={[styles.folderChipText, isActive && styles.folderChipTextActive]}>
                          {folder.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <PrimaryButton
                  title="Add"
                  icon="add-circle-outline"
                  onPress={addToFolder}
                  disabled={!selectedFolderId || Boolean(selectedPhoto.folderId)}
                />
                <PrimaryButton
                  title="Delete picture"
                  icon="trash-outline"
                  onPress={confirmDelete}
                  variant="secondary"
                />
              </Panel>
            </>
          ) : null}
        </Screen>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  modalHeader: {
    marginBottom: -4
  },
  closeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  closeText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800'
  },
  preview: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.panelLight
  },
  detailPanel: {
    gap: 14
  },
  folderList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  folderChip: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.panelLight
  },
  folderChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent
  },
  folderChipText: {
    color: colors.text,
    fontWeight: '800'
  },
  folderChipTextActive: {
    color: '#ffffff'
  }
});
