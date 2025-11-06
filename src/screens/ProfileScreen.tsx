import { View, Button, Text } from 'react-native';
import { RootStackParamList } from '../AppNavigator';
import { RouteProp } from '@react-navigation/native';

export default function ProfileScreen({
  route,
}: {
  route: RouteProp<RootStackParamList, 'Profile'>;
}) {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-semibold">
        This is {route.params.name}'s profile
      </Text>
    </View>
  );
}
