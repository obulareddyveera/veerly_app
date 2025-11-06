import React from 'react';
import { View, Text } from 'react-native';
import useStore from '../store/useStore';

export default function ProfileScreen() {
  const { username, counter } = useStore();

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-semibold mb-2">Profile Screen</Text>
      <Text className="text-lg">Username: {username}</Text>
      <Text className="text-lg">Counter value: {counter}</Text>
    </View>
  );
}
