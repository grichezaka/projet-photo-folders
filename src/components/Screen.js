import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/theme';

export default function Screen({ children, scroll = true }) {
  if (!scroll) {
    return <SafeAreaView style={styles.screen}>{children}</SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    gap: 16,
    padding: spacing.page,
    paddingBottom: 36
  }
});
