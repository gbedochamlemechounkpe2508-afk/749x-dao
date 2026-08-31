import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

interface PlaceholderScreenProps {
  label: string;
}

/**
 * Écran temporaire pour les onglets pas encore développés (Rechercher,
 * Soumettre, Classement, Profil) — ces fonctionnalités arrivent dans les
 * phases suivantes du plan (docs/PLAN.md, Phases 2 à 8). La navigation par
 * onglets, elle, fait partie de la Phase 1 (forme du produit).
 */
export function PlaceholderScreen({ label }: PlaceholderScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>{label}</Text>
        <Text style={styles.subtitle}>À venir dans une prochaine phase.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textDim,
    fontSize: 13,
  },
});
