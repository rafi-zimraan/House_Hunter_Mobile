import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, DIMENS } from '../../utils';
import {
  Gap,
  PopularCities,
  RecommendedSpace,
  TipsGuidance,
} from '../../components';
import {
  IMG_CG,
  IMG_JF,
  IMG_GEDUNG,
  IMG_IKONIK_BALI,
  IMG_IKONIK_JAKARTA,
  IMG_IKONIK_YOGYAKARTA,
  IMG_MEETING_ROOM,
  IMG_OFFICE,
} from '../../assets';
import { CityData } from '../../components/screens/homeComponent/PopularCities';
import { SpaceData } from '../../components/screens/homeComponent/RecommendedSpace';
import { TipsData } from '../../components/screens/homeComponent/TipsGuidance';
import { DailyOverview } from '../../components';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: string; title: string };
  Splash: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function Home() {
  const navigation = useNavigation<NavigationProp>();

  const [citiesData, setCitiesData] = useState<CityData[]>([
    {
      id: '1',
      name: 'Jakarta',
      image: IMG_IKONIK_JAKARTA,
      isFavorite: false,
    },
    {
      id: '2',
      name: 'Bali',
      image: IMG_IKONIK_BALI,
      isFavorite: false,
    },
    {
      id: '3',
      name: 'Yogyakarta',
      image: IMG_IKONIK_YOGYAKARTA,
      isFavorite: false,
    },
  ]);

  const [spacesData, setSpacesData] = useState<SpaceData[]>([
    {
      id: '1',
      title: 'Kuretakeso Hott',
      image: IMG_OFFICE,
      price: 52,
      location: 'Bandung, Germany',
      rating: 4,
      maxRating: 5,
      isFavorite: false,
    },
    {
      id: '2',
      title: 'Roemah Nenek',
      image: IMG_GEDUNG,
      price: 11,
      location: 'Seattle, Bogor',
      rating: 5,
      maxRating: 5,
      isFavorite: false,
    },
    {
      id: '3',
      title: 'Darrling How',
      image: IMG_MEETING_ROOM,
      price: 20,
      location: 'Jakarta, Indonesia',
      rating: 3,
      maxRating: 5,
      isFavorite: false,
    },
  ]);

  const [tipsData, setTipsData] = useState<TipsData[]>([
    {
      id: '1',
      title: 'City Guidelines',
      description: 'Updated 20 Apr',
      image: IMG_CG,
    },
    {
      id: '2',
      title: 'Jakarta Fairship',
      description: 'Updated 11 Dec',
      image: IMG_JF,
    },
  ]);

  const handleCityFavoritePress = (cityId: string) => {
    setCitiesData(prevData =>
      prevData.map(city =>
        city.id === cityId ? { ...city, isFavorite: !city.isFavorite } : city,
      ),
    );
  };

  const handleSpaceFavoritePress = (spaceId: string) => {
    setSpacesData(prevData =>
      prevData.map(space =>
        space.id === spaceId
          ? { ...space, isFavorite: !space.isFavorite }
          : space,
      ),
    );
  };

  const handleSpacePress = (spaceId: string) => {
    const space = spacesData.find(s => s.id === spaceId);
    if (space) {
      navigation.navigate('Detail', {
        id: spaceId,
        title: space.title,
      });
    }
  };

  const handleTipsPress = (tipsId: string) => {
    console.log('Clicked tips:', tipsId);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'transparent'} />
      <View style={styles.contentHome}>
        <Text style={styles.TxtExplore}>Explore Now</Text>
        <Text style={styles.TxtDescription}>Mencari kosan yang cozy</Text>
        <Gap height={16} />

        <DailyOverview total={5} completed={2} />
        <Gap height={20} />
        <PopularCities
          title="Popular Cities"
          cities={citiesData}
          onFavoritePress={handleCityFavoritePress}
        />
        <Gap height={DIMENS.px24} />
        <RecommendedSpace
          title="Recommended Space"
          spaces={spacesData}
          onFavoritePress={handleSpaceFavoritePress}
          onSpacePress={handleSpacePress}
        />
        <Gap height={DIMENS.px5} />

        <TipsGuidance
          title="Tips & Guidance"
          tips={tipsData}
          onTipsPress={handleTipsPress}
        />

        <Gap height={DIMENS.px24} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  contentHome: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
  TxtExplore: {
    fontSize: DIMENS.px30,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  TxtDescription: {
    fontSize: DIMENS.px14,
    fontWeight: '400',
    color: COLORS.TEXT_SECONDARY,
    marginTop: 5,
  },
});
