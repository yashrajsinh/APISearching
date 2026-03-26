import React from 'react';

//component
import RenderView from '../components/CardView/RenderView';

import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {};

export default function HomeScreen({}: Props) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <RenderView />
    </SafeAreaView>
  );
}
