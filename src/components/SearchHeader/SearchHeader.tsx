import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSearchPress: () => void;
};

export default function SearchHeader({
  value,
  onChangeText,
  onSearchPress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Search Input */}
        <TextInput
          placeholder="Yum...😋"
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
          placeholderTextColor="#888"
        />

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={onSearchPress}>
          <Text style={styles.icon}> Go </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    padding: 12,
    gap: 10,
    alignItems: 'center',

    backgroundColor: '#fff',

    // THIS fixes the ugly look
    borderBottomWidth: 1,
    borderBottomColor: '#eee',

    // subtle shadow
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  input: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
  },
  button: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F2F4F7', // soft gray

    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 18,
    color: '#318',
  },
});
