import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import CameraScreen from '../screens/CameraScreen';
import FoldersScreen from '../screens/FoldersScreen';
import GalleryScreen from '../screens/GalleryScreen';
import { colors } from '../styles/theme';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            borderTopColor: colors.border,
            backgroundColor: colors.panel
          },
          tabBarActiveTintColor: colors.accentLight,
          tabBarInactiveTintColor: colors.muted,
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Camera: 'camera-outline',
              Pictures: 'images-outline',
              Folders: 'folder-open-outline'
            };

            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          }
        })}
      >
        <Tab.Screen name="Camera" component={CameraScreen} />
        <Tab.Screen name="Pictures" component={GalleryScreen} />
        <Tab.Screen name="Folders" component={FoldersScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
