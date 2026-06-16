  return (
          borderWidth: 1,
      style={[
import { View, ViewProps } from 'react-native';
        style,
    />
        {
import { useAppTheme } from '../theme';
import React from 'react';
          borderRadius: radii[rounded],
}
          borderColor: tokens.border.subtle,
  );
import { Box, type BoxProps } from './Box';
}
/** Elevated container — the base building block for Card and similar surfaces. */
      {...rest}
import { radii } from '../tokens/radii';
export function Surface({ elevationLevel = 'low', rounded = 'lg', bg = 'elevated', style, ...rest }: SurfaceProps) {

      rounded={rounded}

interface SurfaceProps extends BoxProps {
  elevationLevel?: ElevationKey;
import { elevationStyle, type ElevationKey } from '../tokens/elevation';
        },
  const { tokens } = useAppTheme();
