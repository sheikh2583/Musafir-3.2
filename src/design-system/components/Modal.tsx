          flex: 1,
  onClose: () => void;
          backgroundColor: tokens.overlay,
      >

          justifyContent: 'center',
          <Surface elevationLevel="high" p={5}>

}
          padding: spacing[6],
        accessibilityLabel="Close dialog"
import { spacing } from '../tokens/spacing';
import React from 'react';
  );
import { Modal as RNModal, View, Pressable as RNPressable } from 'react-native';
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
          alignItems: 'center',
        style={{
  return (
/** Centered modal dialog for confirmations, pickers, etc. */
  const { tokens } = useAppTheme();

        </RNPressable>
  visible: boolean;
            {children}
          </Surface>
export function Modal({ visible, onClose, children }: ModalProps) {
export interface ModalProps {
        <RNPressable onPress={(e) => e.stopPropagation()} style={{ width: '100%' }}>
import { useAppTheme } from '../theme';
    </RNModal>
      <RNPressable
}
      </RNPressable>
