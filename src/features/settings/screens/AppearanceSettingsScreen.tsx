          onChange={setPreference}
            { value: 'dark', label: 'Dark' },
          ]}
        />
import { VStack } from '@/design-system/primitives/Stack';
        <SegmentedControl
}
          options={[


import { SegmentedControl } from '@/design-system/components';
          value={preference}
        <Text variant="headingLg">Appearance</Text>
  const { preference, setPreference } = useAppTheme();
      </VStack>
  return (
            { value: 'light', label: 'Light' },
/** Wireframe §4 — dark mode support is a stated design principle, not an afterthought. */
      <VStack gap={4} style={{ paddingTop: 16 }}>
    <ScreenWrapper>
import { ScreenWrapper } from '@/components';
import { useAppTheme } from '@/design-system/theme';
    </ScreenWrapper>
import { Text } from '@/design-system/primitives/Text';
            { value: 'system', label: 'System' },
import React from 'react';
