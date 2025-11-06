import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Button, TextInput } from 'react-native';
import useStore from '../store/useStore';
import { RootStackParamList } from '../AppNavigator';

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList, 'Home'>>();

  const { username, setUsername, counter, increment, decrement } = useStore();

  return (
    <View className="flex-1 items-center justify-center bg-white p-4">
      <Text className="text-xl font-bold mb-2">Hello, {username}!</Text>

      <TextInput
        className="border p-2 w-full mb-4"
        placeholder="Enter your name"
        value={username}
        onChangeText={setUsername}
      />

      <Text className="text-lg mb-2">Counter: {counter}</Text>
      <View className="flex-row space-x-2">
        <Button title="Increment" onPress={increment} />
        <Button title="Decrement" onPress={decrement} />
      </View>

      <Button
        title="Go to Jane's profile"
        onPress={() => navigation.navigate('Profile', { name: 'Jane' })}
      />
    </View>
  );
}
