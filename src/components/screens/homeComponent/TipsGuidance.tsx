import React from 'react';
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

export interface TipsData {
  id: string;
  title: string;
  description: string;
  image: any;
}

interface TipsGuidanceProps {
  title?: string;
  tips?: TipsData[];
  onTipsPress?: (tipsId: string) => void;
}

const TipsGuidance: React.FC<TipsGuidanceProps> = ({
  title = 'Tips & Guidance',
  tips = [],
  onTipsPress,
}) => {
  const renderTipItem = (item: TipsData) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.tipCard}
        onPress={() => onTipsPress?.(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={item.image}
            style={styles.tipImage}
            resizeMethod="resize"
            resizeMode="contain"
          />
        </View>

        <View style={styles.contentWrapper}>
          <Text style={styles.tipTitle}>{item.title}</Text>
          <Gap height={DIMENS.px4} />
          <Text style={styles.tipDescription}>{item.description}</Text>
        </View>

        <View style={styles.arrowContainer}>
          <Text style={styles.arrowText}>›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <Gap height={DIMENS.px16} />

      <View style={styles.listContainer}>
        {tips.map(tip => renderTipItem(tip))}
      </View>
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
  listContainer: {
    paddingHorizontal: DIMENS.px5,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: DIMENS.px16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  imageWrapper: {
    position: 'relative',
    width: 80,
    height: 100,
    marginRight: DIMENS.px16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  tipImage: {
    width: '100%',
    height: '100%',
  },
  contentWrapper: {
    flex: 1,
  },
  tipTitle: {
    fontSize: DIMENS.px24,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  tipDescription: {
    fontSize: DIMENS.px12,
    fontWeight: '400',
    color: COLORS.TEXT_SECONDARY,
  },
  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: DIMENS.px8,
  },
  arrowText: {
    fontSize: 28,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '300',
  },
});

export default TipsGuidance;
