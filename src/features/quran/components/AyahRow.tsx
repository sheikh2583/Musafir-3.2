}
export function AyahRow({ ayah, showTranslation, isBookmarked, onToggleBookmark, onPlayAudio }: AyahRowProps) {
}
            accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          <IconButton
  isBookmarked: boolean;
          />
  );
          {ayah.textTranslation}
          <IconButton name="Play" size={16} accessibilityLabel="Play recitation" onPress={onPlayAudio} />
        </HStack>
  onToggleBookmark: () => void;
        <Text variant="bodySm" color="secondary">
import { IconButton } from '@/design-system/primitives/IconButton';
  return (
    </VStack>
      <HStack justify="space-between">
        </Text>

      {showTranslation ? (
            size={16}

        <HStack gap={1}>
import { Text } from '@/design-system/primitives/Text';
import type { Ayah } from '@/types';
import { ArabicText } from '@/components';
      ) : null}
import { HStack, VStack } from '@/design-system/primitives/Stack';
            color={isBookmarked ? 'brand' : 'muted'}
    <VStack gap={2} style={{ paddingVertical: 12 }}>
      </HStack>
            name={isBookmarked ? 'BookmarkCheck' : 'Bookmark'}
        <Text variant="caption" color="muted">{`Ayah ${ayah.ayahNumber}`}</Text>
  onPlayAudio: () => void;
import React from 'react';
