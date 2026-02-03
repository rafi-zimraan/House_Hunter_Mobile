import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  TouchableOpacity,
} from 'react-native';
import { COLORS, DIMENS } from '../../../utils';
import { Gap } from '../../index';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;
const CARD_HEIGHT = 250;

export interface CityData {
  id: string;
  name: string;
  image: any;
  isFavorite?: boolean;
}

interface PopularCitiesProps {
  title?: string;
  cities?: CityData[];
  onFavoritePress?: (cityId: string) => void;
}

const PopularCities: React.FC<PopularCitiesProps> = ({
  title = 'Popular Cities',
  cities = [],
  onFavoritePress,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / CARD_WIDTH);
    setActiveIndex(currentIndex);
  };

  const renderCityCard = (item: CityData) => {
    return (
      <View key={item.id} style={styles.cardWrapper}>
        <View style={styles.card}>
          <Image source={item.image} style={styles.cardImage} />
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => onFavoritePress?.(item.id)}
          >
            <Text style={styles.favoriteIcon}>
              {item.isFavorite ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.name}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>{title}</Text>

      <Gap height={DIMENS.px12} />
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        snapToInterval={CARD_WIDTH}
        decelerationRate="fast"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {cities.map(city => renderCityCard(city))}
      </ScrollView>
      <Gap height={DIMENS.px16} />
      <View style={styles.dotsContainer}>
        {cities.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex == index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: DIMENS.px16,
  },

  headerTitle: {
    fontSize: DIMENS.px18,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  scrollView: {
    marginHorizontal: -DIMENS.px20,
  },
  scrollContent: {
    paddingHorizontal: DIMENS.px20,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginRight: DIMENS.px12,
  },
  card: {
    width: '100%',
    height: CARD_HEIGHT,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: '85%',
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: DIMENS.px12,
    right: DIMENS.px12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  favoriteIcon: {
    fontSize: DIMENS.px24,
  },
  cardContent: {
    height: '15%',
    justifyContent: 'center',
    paddingHorizontal: DIMENS.px12,
    backgroundColor: COLORS.WHITE,
  },
  cardTitle: {
    fontSize: DIMENS.px16,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: DIMENS.px20,
    paddingTop: DIMENS.px12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.GRAY_LIGHT,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: COLORS.PURPLE,
    width: 24,
  },
});

export default PopularCities;
