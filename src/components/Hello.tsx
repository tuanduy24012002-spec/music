import React from 'react';
import { Text } from 'react-native';

export default function Hello({ children }: { children?: React.ReactNode }) {
  return <Text>{children ?? 'Hello'}</Text>;
}
