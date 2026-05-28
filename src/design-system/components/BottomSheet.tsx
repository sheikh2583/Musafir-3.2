export interface AppBottomSheetProps {
}
      index={-1}
export const AppBottomSheet = forwardRef<GorhomBottomSheet, AppBottomSheetProps>(function AppBottomSheet(
      <BottomSheetView style={{ padding: spacing[4] }}>{children}</BottomSheetView>
      )}
      handleIndicatorStyle={{ backgroundColor: tokens.border.strong }}
      enablePanDownToClose


import { spacing } from '../tokens/spacing';
import { useAppTheme } from '../theme';
    >
import React, { forwardRef, useMemo } from 'react';
  onDismiss?: () => void;
      backdropComponent={(props) => (
  { children, snapPoints = ['50%', '85%'], onDismiss },
      ref={ref}
      snapPoints={points}
  ref

  const points = useMemo(() => snapPoints, [snapPoints]);
});
      onClose={onDismiss}
  return (
import { radii } from '../tokens/radii';
        <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.4} />
/** Wraps @gorhom/bottom-sheet with themed styling — used for pickers, filters, Qari selection. */
    <GorhomBottomSheet
) {
    </GorhomBottomSheet>
  );
import GorhomBottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
  snapPoints?: (string | number)[];
  children: React.ReactNode;
      backgroundStyle={{ backgroundColor: tokens.background.elevated, borderTopLeftRadius: radii.xl, borderTopRightRadius: radii.xl }}
