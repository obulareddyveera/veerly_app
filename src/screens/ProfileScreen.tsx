import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { gql, useQuery } from '@apollo/client';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../AppNavigator';

type ProfileScreenRouteProp = RouteProp<RootStackParamList, 'Profile'>;

const GET_USER = gql`
  query getUser($name: String!) {
    user(name: $name) {
      id
      name
      email
    }
  }
`;

export default function ProfileScreen({
  route,
}: {
  route: ProfileScreenRouteProp;
}) {
  const { name } = route.params;
  const { loading, error, data } = useQuery(GET_USER, { variables: { name } });

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <View className="p-4">
      <Text className="text-xl font-bold">Name: {data.user.name}</Text>
      <Text>Email: {data.user.email}</Text>
    </View>
  );
}
