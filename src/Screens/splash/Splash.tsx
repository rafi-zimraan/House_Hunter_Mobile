import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { COLORS, DIMENS } from '../../utils';
import { ICON_LOGO, IMG_BOTTOM } from '../../assets';
import Gap from '../../components/screens/Gap';

export default function Splash({ navigation }: any) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'transparent'} />
      <View style={styles.card}>
        <Image source={ICON_LOGO} style={styles.icon} />
        <Gap height={15} />
        <Text style={styles.title}>Find Cozy House{'\n'}to Stay and Happy</Text>
        <Gap height={15} />
        <Text style={styles.subtitle}>
          Stop membuang banyak waktu{'\n'}
          pada tempat yang tidak habitable
        </Text>
        <Gap height={10} />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Explore Now</Text>
        </TouchableOpacity>
        <Gap height={30} />
        <Image source={IMG_BOTTOM} style={styles.image} resizeMode="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  card: {
    overflow: 'hidden',
    paddingTop: 90,
  },
  icon: {
    width: 48,
    height: 48,
    marginLeft: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: DIMENS.px28,
    fontWeight: '700',
    color: COLORS.TEXT_PRIMARY,
    marginHorizontal: 24,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: DIMENS.px14,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 12,
    marginHorizontal: 24,
    lineHeight: 22,
  },
  button: {
    backgroundColor: COLORS.PURPLE,
    alignSelf: 'flex-start',
    marginTop: 24,
    marginLeft: 24,
    paddingVertical: 12,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontWeight: '700',
    fontSize: DIMENS.px16,
  },
  image: {
    width: '100%',
    height: 500,
  },
});
