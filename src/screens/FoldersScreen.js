import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Panel from '../components/Panel';
import PhotoGrid from '../components/PhotoGrid';
import PrimaryButton from '../components/PrimaryButton';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import { addFolder, deleteFolder, removePhotoFromFolder } from '../store/gallerySlice';
import {
  selectFolderById,
  selectFolders,
  selectPhotos,
  selectPhotosByFolder
} from '../store/gallerySelectors';
import { colors } from '../styles/theme';

export default function FoldersScreen() {
  const dispatch = useDispatch();
  const folders = useSelector(selectFolders);
  const photos = useSelector(selectPhotos);
  const [folderName, setFolderName] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const selectedFolder = useSelector((state) => selectFolderById(state, selectedFolderId));
  const folderPhotos = useSelector((state) => selectPhotosByFolder(state, selectedFolderId));

  function createFolder() {
    const name = folderName.trim();

    if (!name) {
      return;
    }

    dispatch(
      addFolder({
        id: `folder-${Date.now()}`,
        name,
        createdAt: new Date().toISOString()
      })
    );
    setFolderName('');
  }

  function confirmDeleteFolder(folder) {
    Alert.alert('Delete folder', `Supprimer le folder ${folder.name} ? Les photos resteront dans Pictures.`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          dispatch(deleteFolder(folder.id));
          if (selectedFolderId === folder.id) {
            setSelectedFolderId(null);
          }
        }
      }
    ]);
  }

  function removeFromFolder() {
    if (!selectedPhoto) {
      return;
    }

    dispatch(removePhotoFromFolder(selectedPhoto.id));
    setSelectedPhoto(null);
  }

  if (selectedFolder) {
    return (
      <Screen>
        <TouchableOpacity style={styles.backButton} onPress={() => setSelectedFolderId(null)}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
          <Text style={styles.backText}>Folders</Text>
        </TouchableOpacity>

        <SectionTitle
          title={selectedFolder.name}
          subtitle="Photos presentes dans ce folder. Clique une photo pour la retirer."
        />

        <Panel>
          <PhotoGrid
            photos={folderPhotos}
            onPressPhoto={setSelectedPhoto}
            emptyText="Ce folder est vide pour le moment."
          />
        </Panel>

        <PrimaryButton
          title="Delete folder"
          icon="trash-outline"
          onPress={() => confirmDeleteFolder(selectedFolder)}
          variant="secondary"
        />

        <Modal visible={Boolean(selectedPhoto)} animationType="slide" onRequestClose={() => setSelectedPhoto(null)}>
          <Screen>
            <TouchableOpacity style={styles.backButton} onPress={() => setSelectedPhoto(null)}>
              <Ionicons name="chevron-back" size={22} color={colors.text} />
              <Text style={styles.backText}>{selectedFolder.name}</Text>
            </TouchableOpacity>

            {selectedPhoto ? (
              <>
                <Image source={{ uri: selectedPhoto.uri }} style={styles.preview} />
                <Panel style={styles.removePanel}>
                  <SectionTitle
                    title="Folder picture"
                    subtitle="Remove retire seulement la photo du folder, pas de la galerie."
                  />
                  <PrimaryButton title="Remove" icon="remove-circle-outline" onPress={removeFromFolder} />
                </Panel>
              </>
            ) : null}
          </Screen>
        </Modal>
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionTitle title="Folders" subtitle="Cree des folders et retrouve les photos classees." />

      <Panel style={styles.form}>
        <TextInput
          style={styles.input}
          value={folderName}
          onChangeText={setFolderName}
          placeholder="New folder name"
          placeholderTextColor={colors.muted}
        />
        <PrimaryButton title="New folder" icon="add-outline" onPress={createFolder} disabled={!folderName.trim()} />
      </Panel>

      <View style={styles.folderList}>
        {folders.map((folder) => {
          const count = photos.filter((photo) => photo.folderId === folder.id).length;

          return (
            <TouchableOpacity key={folder.id} style={styles.folderCard} onPress={() => setSelectedFolderId(folder.id)}>
              <View style={styles.folderIcon}>
                <Ionicons name="folder-open" size={26} color={colors.accentLight} />
              </View>
              <View style={styles.folderInfo}>
                <Text style={styles.folderName}>{folder.name}</Text>
                <Text style={styles.folderCount}>{count} photo{count > 1 ? 's' : ''}</Text>
              </View>
              <TouchableOpacity style={styles.deleteIcon} onPress={() => confirmDeleteFolder(folder)}>
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 12
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    color: colors.text,
    backgroundColor: colors.panelLight
  },
  folderList: {
    gap: 12
  },
  folderCard: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.panel
  },
  folderIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.accentSoft
  },
  folderInfo: {
    flex: 1
  },
  folderName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900'
  },
  folderCount: {
    marginTop: 3,
    color: colors.muted
  },
  deleteIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.panelLight
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  backText: {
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
  removePanel: {
    gap: 14
  }
});
