import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  FlatList,
  Linking,
  Platform,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, DIMENS } from '../../utils';
import { Gap } from '../../components';
import { IMG_OFFICE, IMG_GEDUNG, IMG_MEETING_ROOM } from '../../assets';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: string; title: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Detail'>;

interface RouteParams {
  id: string;
  title: string;
}

interface FacilityItem {
  id: string;
  icon: string;
  count: number;
  label: string;
}

export default function Details() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { id, title } = route.params as RouteParams;
  const [isFavorite, setIsFavorite] = useState(false);

  const facilityData: FacilityItem[] = [
    {
      id: '1',
      icon: '🍳',
      count: 2,
      label: 'kitchen',
    },
    {
      id: '2',
      icon: '🛏️',
      count: 3,
      label: 'bedroom',
    },
    {
      id: '3',
      icon: '🚪',
      count: 3,
      label: 'Big Lemari',
    },
  ];

  const photosData = [IMG_OFFICE, IMG_GEDUNG, IMG_MEETING_ROOM];

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleFavoritePress = () => {
    setIsFavorite(!isFavorite);
  };

  const handleBookNow = () => {
    console.log('Book Now pressed for:', id);
  };

  const renderFacilityItem = (item: FacilityItem) => (
    <View style={styles.facilityItem}>
      <Text style={styles.facilityIcon}>{item.icon}</Text>
      <Text style={styles.facilityCount}>{item.count}</Text>
      <Text style={styles.facilityLabel}>{item.label}</Text>
    </View>
  );

  const renderPhotoItem = ({ item }: { item: any }) => (
    <Image source={item} style={styles.photoItem} />
  );

  const detailData = {
    id,
    title,
    price: 52,
    location: {
      address: 'Jln. Kappan Sukses No. 20',
      city: 'Pontianak',
      latitude: -0.0888069,
      longitude: 109.3834178,
    },
  };

  const openMaps = (lat?: number, lng?: number, label?: string) => {
    if (lat == undefined || lng == undefined) {
      Alert.alert('Lokasi belum tersedia');
      return;
    }

    const url = Platform.select({
      ios: `http://maps.apple.com/?ll=${lat},${lng}&q=${label}`,
      android: `geo:${lat},${lng}?q=${lat},${lng}(${label})`,
    });

    Linking.openURL(url!);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'transparent'} />
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.buttonCircleLeft}
          onPress={handleBackPress}
        >
          <Text style={styles.buttonIcon}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonCircle}
          onPress={handleFavoritePress}
        >
          <Text style={styles.buttonIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <Gap height={50} />
      <Image
        source={IMG_OFFICE}
        style={styles.mainImage}
        resizeMethod="resize"
        resizeMode="contain"
      />

      <View style={styles.contentContainer}>
        <View style={styles.titleContainer}>
          <View>
            <Text style={styles.title}>{title}</Text>
            <Gap height={8} />
            <View style={styles.ratingContainer}>
              <Text style={styles.stars}>⭐ ⭐ ⭐ ⭐ ☆</Text>
            </View>
          </View>
        </View>

        <Gap height={12} />
        <Text style={styles.price}>$52 / month</Text>
        <Gap height={DIMENS.px24} />
        <View>
          <Text style={styles.sectionTitle}>Main Facilities</Text>
          <Gap height={20} />
          <View style={styles.facilitiesContainer}>
            {facilityData.map(item => (
              <View key={item.id}>{renderFacilityItem(item)}</View>
            ))}
          </View>
        </View>

        <Gap height={DIMENS.px24} />
        <View>
          <Text style={styles.sectionTitle}>Photos</Text>
          <Gap height={16} />
          <FlatList
            data={photosData}
            renderItem={renderPhotoItem}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            scrollEnabled
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <Gap width={12} />}
          />
        </View>

        <Gap height={DIMENS.px24} />
        <View>
          <Text style={styles.sectionTitle}>Location</Text>
          <Gap height={12} />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              openMaps(
                detailData.location.latitude,
                detailData.location.longitude,
                detailData.title,
              )
            }
          >
            <View style={styles.locationContainer}>
              <View style={styles.locationContent}>
                <Text style={styles.locationTitle}>
                  {detailData.location.address}
                </Text>
                <Text style={styles.locationSubtitle}>
                  {detailData.location.city}
                </Text>
              </View>
              <Text style={styles.locationIcon}>📍</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Gap height={DIMENS.px24} />
        <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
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
  headerContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    paddingHorizontal: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  buttonCircleLeft: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonCircle: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonIcon: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  mainImage: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: DIMENS.px24,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  ratingContainer: {
    marginTop: 8,
  },
  stars: {
    fontSize: 14,
  },
  price: {
    fontSize: DIMENS.px20,
    fontWeight: '600',
    color: COLORS.PRIMARY,
  },
  sectionTitle: {
    fontSize: DIMENS.px18,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  facilitiesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  facilityItem: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  facilityIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  facilityCount: {
    fontSize: DIMENS.px18,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  facilityLabel: {
    fontSize: DIMENS.px12,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '400',
  },
  photoItem: {
    width: 120,
    height: 120,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND,
    padding: 16,
    borderRadius: 12,
  },
  locationContent: {
    flex: 1,
  },
  locationTitle: {
    fontSize: DIMENS.px14,
    fontWeight: '500',
    color: COLORS.TEXT_PRIMARY,
  },
  locationSubtitle: {
    fontSize: DIMENS.px13,
    fontWeight: '400',
    color: COLORS.TEXT_SECONDARY,
    marginTop: 4,
  },
  locationIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
  bookButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  bookButtonText: {
    fontSize: DIMENS.px16,
    fontWeight: '600',
    color: COLORS.WHITE,
  },
});
