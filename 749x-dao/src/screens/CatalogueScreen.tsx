import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DEMO_VIDEOS } from '../data/demoVideos';
import { GENRES } from '../data/genres';
import { GenreFilterBar } from '../components/GenreFilterBar';
import { VideoCard } from '../components/VideoCard';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';

/**
 * Écran Catalogue — Phase 1 (docs/PLAN.md).
 * User stories : US-1, US-5, US-6, US-14, US-15.
 *
 * Toutes les données sont statiques (DEMO_VIDEOS) pour cette phase ; la
 * connexion à Supabase et aux vraies soumissions arrive en Phase 2.
 */
export function CatalogueScreen() {
  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(null);

  const filteredVideos = useMemo(() => {
    if (!selectedGenreId) return DEMO_VIDEOS;
    return DEMO_VIDEOS.filter((v) => v.genres.includes(selectedGenreId));
  }, [selectedGenreId]);

  const selectedGenreLabel = GENRES.find((g) => g.id === selectedGenreId)?.label;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          749X<Text style={styles.brandDot}>.</Text>Dao
        </Text>
        <Text style={styles.headerSubtitle}>Catalogue</Text>
      </View>

      <GenreFilterBar
        genres={GENRES}
        selectedGenreId={selectedGenreId}
        onSelectGenre={setSelectedGenreId}
      />

      {filteredVideos.length === 0 ? (
        <EmptyState
          title={`Aucune vidéo pour l'instant dans « ${selectedGenreLabel ?? ''} »`}
          subtitle="Sois le premier à en référer une pour ce genre."
        />
      ) : (
        <FlatList
          data={filteredVideos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <VideoCard video={item} />}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  brand: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  brandDot: {
    color: colors.red,
  },
  headerSubtitle: {
    color: colors.textDim,
    fontSize: 12,
  },
  listContent: {
    paddingBottom: 24,
  },
});
