import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../styles/theme';

export default function PrimaryButton({ title, icon, onPress, disabled, loading, variant = 'primary' }) {
  return (
    <TouchableOpacity
      style={[styles.button, variant === 'secondary' && styles.secondary, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <>
          {icon ? (
            <Ionicons name={icon} size={18} color={variant === 'secondary' ? colors.text : '#ffffff'} />
          ) : null}
          <Text style={[styles.text, variant === 'secondary' && styles.secondaryText]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    backgroundColor: colors.accent
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelLight
  },
  disabled: {
    opacity: 0.55
  },
  text: {
    color: '#ffffff',
    fontWeight: '900'
  },
  secondaryText: {
    color: colors.text
  }
});
