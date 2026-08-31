import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { VideoReferee } from '../types/catalogue';
import { GENRES } from '../data/genres';
import { colors } from '../theme/colors';

interface VideoCardProps {
  video: VideoReferee;
}

function genreLabel(genreId: string): string {
  return GENRES.find((g) => g.id === genreId)?.label ?? genreId;
}

/**
 * Carte vidéo pleine largeur, façon fil communautaire (voir docs/DESIGN.md).
 * Critère d'acceptation Phase 1 : "Une vidéo dont le lien YouTube est mort
 * affiche un signal visuel clair au lieu d'un lien cassé silencieux."
 */
export function VideoCard({ video }: VideoCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.thumbWrap}>
        <Image
          source={{ uri: video.thumbnailUrl }}
          style={[styles.thumb, video.isLinkBroken && styles.thumbBroken]}
        />
        {video.isLinkBroken && (
          <View style={styles.brokenBadge}>
            <Text style={styles.brokenBadgeText}>Lien indisponible</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        {video.referrerHandle && (
          <Text style={styles.referrer}>Référé par {video.referrerHandle}</Text>
        )}
        <Text style={styles.title} numberOfLines={2}>
          {video.title}
        </Text>
        {video.referrerComment && (
          <Text style={styles.comment} numberOfLines={2}>
            {video.referrerComment}
          </Text>
        )}
        <View style={styles.genreRow}>
          {video.genres.map((g) => (
            <View key={g} style={styles.genreBadge}>
              <Text style={styles.genreBadgeText}>{genreLabel(g)}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  thumbWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.backgroundDeep,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  thumbBroken: {
    opacity: 0.35,
  },
  brokenBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.red,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  brokenBadgeText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '700',
  },
  body: {
    padding: 12,
  },
  referrer: {
    color: colors.textDim,
    fontSize: 11,
    marginBottom: 4,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  comment: {
    color: colors.textDim,
    fontSize: 12,
    marginBottom: 8,
  },
  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  genreBadge: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  genreBadgeText: {
    color: colors.textDim,
    fontSize: 10,
    fontWeight: '600',
  },
});
