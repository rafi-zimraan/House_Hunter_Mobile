import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { COLORS, DIMENS } from '../../../utils';
import { Gap } from '../../index';

export interface SpaceData {
  id: string;
  title: string;
  image: any;
  price: number;
  location: string;
  rating: number;
  maxRating?: number;
  isFavorite?: boolean;
}

interface RecommendedSpaceProps {
  title?: string;
  spaces?: SpaceData[];
  onFavoritePress?: (spaceId: string) => void;
  onSpacePress?: (spaceId: string) => void;
}

const RecommendedSpace: React.FC<RecommendedSpaceProps> = ({
  title = 'Recommended Space',
  spaces = [],
  onFavoritePress,
  onSpacePress,
}) => {
  const renderSpaceItem = (item: SpaceData) => {
    const maxRating = item.maxRating || 5;
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.spaceCard}
        onPress={() => onSpacePress?.(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={item.image}
            style={styles.spaceImage}
            resizeMethod="resize"
            resizeMode="contain"
          />

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => onFavoritePress?.(item.id)}
          >
            <Text style={styles.favoriteIcon}>
              {item.isFavorite ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contentWrapper}>
          <Text style={styles.spaceTitle}>{item.title}</Text>
          <Gap height={DIMENS.px4} />
          <Text style={styles.priceText}>
            <Text style={styles.priceAmount}>${item.price}</Text>
            <Text style={styles.priceUnit}> / month</Text>
          </Text>
          <Gap height={DIMENS.px8} />
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <Gap height={10} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {spaces.map(space => renderSpaceItem(space))}
        <Gap height={DIMENS.px16} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 5,
  },
  header: {
    paddingHorizontal: 5,
  },
  headerTitle: {
    fontSize: DIMENS.px18,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  scrollView: {
    paddingHorizontal: 5,
  },
  spaceCard: {
    flexDirection: 'row',
    marginBottom: DIMENS.px5,
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'relative',
    width: 120,
    height: 140,
    marginRight: DIMENS.px16,
  },
  spaceImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },

  favoriteButton: {
    position: 'absolute',
    bottom: DIMENS.px24,
    right: DIMENS.px8,
    width: 30,
    height: 30,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: DIMENS.px16,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: DIMENS.px16,
  },
  spaceTitle: {
    fontSize: DIMENS.px16,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  priceText: {
    fontSize: DIMENS.px14,
    fontWeight: '400',
  },
  priceAmount: {
    color: COLORS.PRIMARY,
    fontWeight: '600',
  },
  priceUnit: {
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '400',
  },
  locationText: {
    fontSize: DIMENS.px12,
    fontWeight: '400',
    color: COLORS.TEXT_SECONDARY,
  },
});

export default RecommendedSpace;
