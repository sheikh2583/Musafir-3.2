        <Text variant="caption" color="muted">{source}</Text>
        <Text variant="bodyLg" style={{ lineHeight: 26 }}>{excerpt}</Text>
import React from 'react';
export interface DailyHadithCardProps {
import { Icon } from '@/design-system/primitives/Icon';
        </HStack>
      <VStack gap={3}>

  source: string;
import { Card } from '@/design-system/components';
    <Card>
}
import { HStack, VStack } from '@/design-system/primitives/Stack';

  );
import { Text } from '@/design-system/primitives/Text';
}
export function DailyHadithCard({ excerpt, source }: DailyHadithCardProps) {
  return (
    </Card>
