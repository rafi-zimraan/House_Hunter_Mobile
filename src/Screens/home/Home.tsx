import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, DIMENS } from '../../utils';
import { Gap } from '../../components';

export default function Home() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'transparent'} />
      <View style={styles.contentHome}>
        <Text style={styles.TxtExplore}>Explore Now</Text>
        <Text style={styles.TxtDescription}>Mencari kosan yang cozy</Text>

        <Gap height={20} />

        <Text style={styles.TxtPopularCities}>Popular Cities</Text>
      </View>
    </View>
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
    fontSize: DIMENS.huge,
    fontWeight: '600',
    color: COLORS.TEXT_PRIMARY,
  },
  TxtDescription: {
    fontSize: DIMENS.m,
    fontWeight: '400',
    color: COLORS.TEXT_SECONDARY,
    marginTop: 5,
  },
  TxtPopularCities: {
    fontSize: DIMENS.l,
    fontWeight: '500',
    color: COLORS.TEXT_PRIMARY,
  },
});
