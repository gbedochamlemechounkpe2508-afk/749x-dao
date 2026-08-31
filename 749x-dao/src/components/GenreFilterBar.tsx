import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Genre } from '../types/catalogue';
import { colors } from '../theme/colors';

interface GenreFilterBarProps {
  genres: Genre[];
  selectedGenreId: string | null;
  onSelectGenre: (genreId: string | null) => void;
}

/**
 * Barre de filtre par genre — critère d'acceptation Phase 1 :
 * "Le filtre par genre restreint correctement la liste affichée."
 * "Tous" (selectedGenreId === null) réaffiche le catalogue complet.
 */
export function GenreFilterBar({ genres, selectedGenreId, onSelectGenre }: GenreFilterBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <FilterChip label="Tous" active={selectedGenreId === null} onPress={() => onSelectGenre(null)} />
      {genres.map((genre) => (
        <FilterChip
          key={genre.id}
          label={genre.label}
          active={selectedGenreId === genre.id}
          onPress={() => onSelectGenre(genre.id)}
        />
      ))}
    </ScrollView>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue,
  },
  chipLabel: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '600',
  },
  chipLabelActive: {
    color: colors.text,
  },
});
