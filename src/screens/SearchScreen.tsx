import { Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
SafeAreaView;

type Props = {};

const SearchScreen = (props: Props) => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>SearchScreen</Text>
    </SafeAreaView>
  );
};

export default SearchScreen;
