import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/theme';

export default function SectionTitle({ eyebrow, title, text, subtitle, icon }) {
  const description = text || subtitle;

  return (
    <View>
      <View style={styles.headingRow}>
        {icon ? (
          <View style={styles.iconBadge}>
            <Ionicons name={icon} size={22} color={colors.accentLight} />
          </View>
        ) : null}
        <View style={styles.textBlock}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
      {description ? <Text style={styles.text}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft
  },
  textBlock: {
    flex: 1
  },
  eyebrow: {
    marginBottom: 4,
    color: colors.accentLight,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '900'
  },
  text: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  }
});
