import React from 'react';
import { View, ViewStyle } from 'react-native';

type GapProps = {
  width?: number;
  height?: number;
  marginLeft?: number;
  marginRight?: number;
  marginTop?: number;
  marginBottom?: number;
  flex?: number;
  style?: ViewStyle | ViewStyle[];
};

export default function Gap({
  width,
  height,
  marginLeft,
  marginRight,
  marginTop,
  marginBottom,
  flex,
  style,
}: GapProps) {
  return (
    <View
      style={[
        {
          width,
          height,
          marginLeft,
          marginRight,
          marginTop,
          marginBottom,
          flex,
        },
        style,
      ]}
    />
  );
}
