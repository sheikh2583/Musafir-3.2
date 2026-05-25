
    return (
}
        />
          <ListRow
          onPress={() => setSelectedSurah(null)}
  const [startAyahInput, setStartAyahInput] = useState('1');
    <VStack gap={3} style={{ flex: 1 }}>
        />
  const filtered = surahs.filter(
        renderItem={({ item }) => (
  }
 * grid, per "reliable verse progression" being the v1 bar (spec §6 scope).
/**
  );
 */
          value={startAyahInput}
import type { Surah } from '@/types';
  onSelect: (surahId: number, startAyah: number) => void;
          subtitle={`${selectedSurah.ayahCount} ayahs`}
        keyExtractor={(item) => String(item.id)}
      </VStack>
export interface SurahAyahPickerProps {
  surahs: Surah[];
  if (selectedSurah) {
        estimatedItemSize={56}
import { Input } from '@/design-system/primitives/Input';
            showChevron
      s.nameTransliteration.toLowerCase().includes(query.toLowerCase()) ||
            onPress={() => setSelectedSurah(item)}
            subtitle={item.nameTranslation}
  const [query, setQuery] = useState('');
}
import { ListRow } from '@/design-system/components';
        <ListRow
          onSubmitEditing={() => onSelect(selectedSurah.id, ayahNum)}
    </VStack>
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
        )}
  );

          title={selectedSurah.nameTransliteration}

    (s) =>
        <Input
          showChevron
          />
            title={`${item.id}. ${item.nameTransliteration}`}
import { FlashList } from '@shopify/flash-list';

      <Input placeholder="Search surah" value={query} onChangeText={setQuery} />
          keyboardType="number-pad"
          label="Starting ayah"
  return (
 * Setup-step picker (wireframe screen 05 precursor). v1 keeps ayah entry as
export function SurahAyahPicker({ surahs, onSelect }: SurahAyahPickerProps) {
import React, { useState } from 'react';

      <VStack gap={4}>
 * a simple numeric field once a surah is chosen rather than a full ayah
    );
import { VStack } from '@/design-system/primitives/Stack';
      s.nameTranslation.toLowerCase().includes(query.toLowerCase())
      />
      <FlashList
        data={filtered}
