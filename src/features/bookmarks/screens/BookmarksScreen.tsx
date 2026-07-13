import { useBookmarks, useRemoveBookmark } from '../api/bookmarkQueries';
            ItemSeparatorComponent={() => <VStack style={{ height: 12 }} />}
                      onPress={(event) => {
  const { show: showToast } = useToast();
          />
        ) : (
      return true;
                  }}
                </VStack>
  const removeBookmark = useRemoveBookmark();
                    weight="600"
                  <Text
                    variant="caption"
                      color="brand"
        </ScrollView>
  hadith: 'HADITH',
                    <VStack gap={1} style={{ flex: 1 }}>
                <VStack gap={3}>
    } else if (item.contentType === 'dua') {
            estimatedItemSize={260}
        ) : data.length === 0 ? (
  const openBookmark = (item: BookmarkListItem) => {
        <LibraryHeader title="Bookmarks" subtitle="Your saved content, available offline" onBack={goBack} />
                      accessibilityLabel="Remove bookmark"
    </ScreenWrapper>
                  {item.translation ? (
        {isLoading ? (
            {filters.map((item) => {
                    borderColor: selected ? tokens.brand.primary : tokens.border.subtle,
import { ArabicText, EmptyState, ScreenWrapper } from '@/components';
    if (item.contentType === 'quran') {
  { value: 'dua', label: 'Duas' },
  return (
  const { data = [], isLoading, isError, refetch } = useBookmarks(filter);
                  {item.arabic ? <ArabicText size={21} lineHeight={38}>{item.arabic}</ArabicText> : null}
            })}
              );
import { Pressable } from '@/design-system/primitives/Pressable';
                <Pressable
      <VStack gap={4} style={{ flex: 1 }}>

      router.push('/(tabs)/more/duas' as never);
        ) : isError ? (
                  style={{
                    borderRadius: 999,
                </Pressable>
                      <Text variant="caption" color="brand" weight="700">{typeLabels[item.contentType]}</Text>
      const [surahId] = item.contentRef.split(':');
  quran: 'QURAN',
                  </Text>
  );
            description="Tap the bookmark icon beside content you want to return to later."
                          onError: () => showToast('Could not remove bookmark', 'error'),
import { Text } from '@/design-system/primitives/Text';
          <VStack gap={2}>{Array.from({ length: 5 }).map((_, index) => <SkeletonListRow key={index} />)}</VStack>
          <HStack gap={2}>
import { LibraryHeader } from '@/features/library/screens/LibraryHeader';
                    backgroundColor: selected ? tokens.brand.primary : tokens.background.secondary,
            keyExtractor={(item) => item.id}
                        event.stopPropagation();
          <EmptyState
    });
                      variant="soft"
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
                        });
    <ScreenWrapper>
                    borderWidth: 1,
                  ) : null}
};
export function BookmarksScreen() {
const typeLabels: Record<BookmarkableContentType, string> = {
        )}
      router.push('/(tabs)/more/names' as never);
                        removeBookmark.mutate(item.id, {
    return () => subscription.remove();
      goBack();
import type { BookmarkableContentType } from '@/types';
              const selected = filter === item.value;
  }, [goBack]));
  { value: 'name', label: 'Names' },
import { HStack, VStack } from '@/design-system/primitives/Stack';
import { BackHandler, ScrollView } from 'react-native';
  };
                      <Text variant="caption" color="secondary">{item.subtitle}</Text>
  useFocusEffect(useCallback(() => {
            data={data}
                    <Text variant="bodySm" color="secondary" numberOfLines={5}>{item.translation}</Text>
                      name="BookmarkCheck"
    } else if (item.contentType === 'hadith' && item.collectionId) {
              </Card>
  { value: 'hadith', label: 'Hadith' },
const filters: { value: BookmarkableContentType | null; label: string }[] = [


                  accessibilityRole="button"
      router.push(`/(tabs)/quran/${surahId}` as never);

                      <Text variant="headingSm">{item.title}</Text>
import React, { useCallback, useState } from 'react';
            variant="no-data"
                  </HStack>
}
import { IconButton } from '@/design-system/primitives/IconButton';
import { FlashList } from '@shopify/flash-list';
                  onPress={() => setFilter(item.value)}
    } else if (item.contentType === 'name') {
  const { tokens } = useAppTheme();
import type { BookmarkListItem } from '../types/bookmark.types';
                    </VStack>
                  <HStack justify="space-between" gap={3}>
  { value: 'quran', label: 'Quran' },
          />
                    <IconButton
              return (
      </VStack>
          <EmptyState variant="error" actionLabel="Try again" onAction={() => refetch()} />
                  >
  const router = useRouter();
                          onSuccess: () => showToast('Bookmark removed'),
            title={filter ? `No ${filters.find((item) => item.value === filter)?.label} bookmarks` : 'No bookmarks yet'}
  { value: null, label: 'All' },
                    {item.label}
  const goBack = useCallback(() => router.replace('/(tabs)/more'), [router]);
  name: 'NAME',
            )}
                      }}
          </HStack>
];
import { Card, SkeletonListRow, useToast } from '@/design-system/components';
import { useAppTheme } from '@/design-system/theme';

import { useFocusEffect, useRouter } from 'expo-router';
      router.push(`/(tabs)/more/hadith/${item.collectionId}` as never);
              <Card onPress={() => openBookmark(item)}>
                    paddingVertical: 9,
          <FlashList<BookmarkListItem>

            renderItem={({ item }) => (

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
                    />
  const [filter, setFilter] = useState<BookmarkableContentType | null>(null);
                    style={{ color: selected ? tokens.text.inverse : tokens.text.secondary }}
                    paddingHorizontal: 14,
