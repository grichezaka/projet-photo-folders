import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import Panel from '../components/Panel';
import PrimaryButton from '../components/PrimaryButton';
import Screen from '../components/Screen';
import SectionTitle from '../components/SectionTitle';
import { addPhoto } from '../store/gallerySlice';
import { colors } from '../styles/theme';
import { savePhotoFile } from '../utils/photoStorage';

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const dispatch = useDispatch();
  const [permission, requestPermission] = useCameraPermissions();
  const [isSaving, setIsSaving] = useState(false);

  async function takePhoto() {
    if (!cameraRef.current || isSaving) {
      return;
    }

    try {
      setIsSaving(true);
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      const storedUri = await savePhotoFile(photo.uri);

      dispatch(
        addPhoto({
          id: `photo-${Date.now()}`,
          uri: storedUri,
          folderId: null,
          createdAt: new Date().toISOString()
        })
      );

      Alert.alert('Photo sauvegardee', 'La photo est disponible dans Pictures.');
    } catch (error) {
      Alert.alert('Erreur', error?.message || "La photo n'a pas pu etre sauvegardee.");
    } finally {
      setIsSaving(false);
    }
  }

  if (!permission) {
    return (
      <Screen>
        <SectionTitle title="Camera" subtitle="Chargement de la camera..." />
      </Screen>
    );
  }

  if (!permission.granted) {
    return (
      <Screen>
        <SectionTitle title="Camera" subtitle="Autorise la camera pour prendre des photos." />
        <Panel style={styles.permissionPanel}>
          <Ionicons name="camera-outline" size={42} color={colors.accentLight} />
          <Text style={styles.permissionText}>
            L'application a besoin de la permission camera pour creer une galerie locale.
          </Text>
          <PrimaryButton title="Autoriser la camera" icon="lock-open-outline" onPress={requestPermission} />
        </Panel>
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <SectionTitle title="Camera" subtitle="Prends une photo, elle sera sauvegardee dans Pictures." />
        </View>

        <View style={styles.cameraCard}>
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="Take photo" icon="camera" onPress={takePhoto} loading={isSaving} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 20,
    paddingBottom: 28
  },
  header: {
    paddingTop: 6
  },
  cameraCard: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    backgroundColor: colors.panel
  },
  camera: {
    flex: 1
  },
  actions: {
    gap: 10
  },
  permissionPanel: {
    alignItems: 'center',
    gap: 14
  },
  permissionText: {
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22
  }
});
