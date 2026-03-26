import React from 'react';
import { View } from 'react-native';
//component
import RenderView from '../components/CardView/RenderView';

type Props = {};

export default function HomeScreen({}: Props) {
  return (
    <View style={{ flex: 1 }}>
      <RenderView />
    </View>
  );
}
