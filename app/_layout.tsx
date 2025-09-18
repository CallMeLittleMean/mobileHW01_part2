import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: '' }} />
      {/* Xóa các screen khác nếu bạn không cần chúng */}
    </Stack>
  );
}