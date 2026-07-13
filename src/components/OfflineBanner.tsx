  const { tokens } = useAppTheme();
          paddingVertical: spacing[2],
        justify="center"
 * Persistent, non-blocking banner shown when the device is offline or when
  return (
 * writes are queued for sync (§8.2, §15). Rendered once near the app root,
import { useConnectivityStore } from '@/stores/useConnectivityStore';
        }}
import { spacing } from '@/design-system/tokens/spacing';
  const message = !isOnline
export function OfflineBanner() {
}
      </HStack>
  const isOnline = useConnectivityStore((s) => s.isOnline);

          backgroundColor: isOnline ? tokens.semantic.info : tokens.text.muted,
/**
import { useAppTheme } from '@/design-system/theme';
        gap={2}
    : `Syncing ${pendingCount} pending change${pendingCount === 1 ? '' : 's'}...`;

import { useSyncQueueStore } from '@/stores/useSyncQueueStore';
 */
  const pendingCount = useSyncQueueStore((s) => s.pendingWrites.length);
import { HStack } from '@/design-system/primitives/Stack';
  );
    <Animated.View entering={FadeInUp} exiting={FadeOutUp}>
  if (isOnline && pendingCount === 0) return null;

import { Text } from '@/design-system/primitives/Text';
    </Animated.View>
      <HStack
    ? 'You are offline. Downloaded content is still available.'
        </Text>

        style={{
      >
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
          paddingHorizontal: spacing[4],
          {message}
import React from 'react';
import { View } from 'react-native';
import { Icon } from '@/design-system/primitives/Icon';
        <Icon name={isOnline ? 'RefreshCw' : 'WifiOff'} size={14} color="inverse" />
 * not per-screen.
