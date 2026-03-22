import { tokens } from '@fluentui/react-components';
import { Builder } from '@builder.io/react';

/**
 * Extract and register Fluent UI design tokens as Builder.io design system
 * This makes Fluent's colors, typography, spacing, and other tokens available in Builder's visual editor
 */

// Colors from Fluent UI
const fluentColors = {
  // Neutral colors
  colorNeutralForeground1: tokens.colorNeutralForeground1,
  colorNeutralForeground2: tokens.colorNeutralForeground2,
  colorNeutralForeground2Hover: tokens.colorNeutralForeground2Hover,
  colorNeutralForeground2Pressed: tokens.colorNeutralForeground2Pressed,
  colorNeutralForeground3: tokens.colorNeutralForeground3,
  colorNeutralForeground4: tokens.colorNeutralForeground4,
  colorNeutralBackground1: tokens.colorNeutralBackground1,
  colorNeutralBackground1Hover: tokens.colorNeutralBackground1Hover,
  colorNeutralBackground1Pressed: tokens.colorNeutralBackground1Pressed,
  colorNeutralBackground2: tokens.colorNeutralBackground2,
  colorNeutralBackground2Hover: tokens.colorNeutralBackground2Hover,
  colorNeutralBackground2Pressed: tokens.colorNeutralBackground2Pressed,
  colorNeutralBackground3: tokens.colorNeutralBackground3,
  colorNeutralBackground4: tokens.colorNeutralBackground4,
  colorNeutralBorderActive: tokens.colorNeutralBorderActive,
  colorNeutralStencil1: tokens.colorNeutralStencil1,
  colorNeutralStencil2: tokens.colorNeutralStencil2,

  // Brand colors
  colorBrandForeground1: tokens.colorBrandForeground1,
  colorBrandForeground2: tokens.colorBrandForeground2,
  colorBrandBackground: tokens.colorBrandBackground,
  colorBrandBackgroundHover: tokens.colorBrandBackgroundHover,
  colorBrandBackgroundPressed: tokens.colorBrandBackgroundPressed,
  colorBrandBorder1: tokens.colorBrandBorder1,
  colorBrandBorder2: tokens.colorBrandBorder2,

  // Status colors
  colorPaletteRedForeground3: tokens.colorPaletteRedForeground3,
  colorPaletteGreenForeground3: tokens.colorPaletteGreenForeground3,
  colorPaletteYellowForeground3: tokens.colorPaletteYellowForeground3,
  colorPaletteBlueBackground2: tokens.colorPaletteBlueBackground2,
};

// Typography
const fluentTypography = {
  // Font families
  fontFamilyBase: tokens.fontFamilyBase,
  fontFamilyMonospace: tokens.fontFamilyMonospace,

  // Font sizes
  fontSizeBase100: tokens.fontSizeBase100,
  fontSizeBase200: tokens.fontSizeBase200,
  fontSizeBase300: tokens.fontSizeBase300,
  fontSizeBase400: tokens.fontSizeBase400,
  fontSizeBase500: tokens.fontSizeBase500,
  fontSizeBase600: tokens.fontSizeBase600,
  fontSizeHero700: tokens.fontSizeHero700,
  fontSizeHero800: tokens.fontSizeHero800,
  fontSizeHero900: tokens.fontSizeHero900,

  // Font weights
  fontWeightRegular: tokens.fontWeightRegular,
  fontWeightMedium: tokens.fontWeightMedium,
  fontWeightSemibold: tokens.fontWeightSemibold,
  fontWeightBold: tokens.fontWeightBold,

  // Line heights
  lineHeightBase100: tokens.lineHeightBase100,
  lineHeightBase200: tokens.lineHeightBase200,
  lineHeightBase300: tokens.lineHeightBase300,
  lineHeightBase400: tokens.lineHeightBase400,
};

// Spacing
const fluentSpacing = {
  spacingHorizontalNone: tokens.spacingHorizontalNone,
  spacingHorizontalXXS: tokens.spacingHorizontalXXS,
  spacingHorizontalXS: tokens.spacingHorizontalXS,
  spacingHorizontalSM: tokens.spacingHorizontalSM,
  spacingHorizontalMD: tokens.spacingHorizontalMD,
  spacingHorizontalLG: tokens.spacingHorizontalLG,
  spacingHorizontalXL: tokens.spacingHorizontalXL,
  spacingHorizontalXXL: tokens.spacingHorizontalXXL,
  spacingVerticalNone: tokens.spacingVerticalNone,
  spacingVerticalXXS: tokens.spacingVerticalXXS,
  spacingVerticalXS: tokens.spacingVerticalXS,
  spacingVerticalSM: tokens.spacingVerticalSM,
  spacingVerticalMD: tokens.spacingVerticalMD,
  spacingVerticalLG: tokens.spacingVerticalLG,
  spacingVerticalXL: tokens.spacingVerticalXL,
  spacingVerticalXXL: tokens.spacingVerticalXXL,
};

// Border radius
const fluentBorderRadius = {
  borderRadiusNone: tokens.borderRadiusNone,
  borderRadiusSmall: tokens.borderRadiusSmall,
  borderRadiusMedium: tokens.borderRadiusMedium,
  borderRadiusLarge: tokens.borderRadiusLarge,
  borderRadiusXLarge: tokens.borderRadiusXLarge,
  borderRadiusCircular: tokens.borderRadiusCircular,
};

// Shadow tokens
const fluentShadows = {
  shadow2: tokens.shadow2,
  shadow4: tokens.shadow4,
  shadow8: tokens.shadow8,
  shadow16: tokens.shadow16,
  shadow28: tokens.shadow28,
  shadow64: tokens.shadow64,
};

/**
 * Register the design system with Builder
 * This makes all tokens available in the Builder visual editor
 */
Builder.registerDesignSystem({
  name: 'Fluent Design System',
  description: 'Microsoft Fluent UI design tokens and components',
  colors: {
    'Neutral Foreground 1': fluentColors.colorNeutralForeground1,
    'Neutral Foreground 2': fluentColors.colorNeutralForeground2,
    'Neutral Foreground 3': fluentColors.colorNeutralForeground3,
    'Neutral Background 1': fluentColors.colorNeutralBackground1,
    'Neutral Background 2': fluentColors.colorNeutralBackground2,
    'Neutral Background 3': fluentColors.colorNeutralBackground3,
    'Neutral Border Active': fluentColors.colorNeutralBorderActive,
    'Brand Foreground 1': fluentColors.colorBrandForeground1,
    'Brand Foreground 2': fluentColors.colorBrandForeground2,
    'Brand Background': fluentColors.colorBrandBackground,
  },
  spacing: {
    'XS': fluentSpacing.spacingHorizontalXS,
    'SM': fluentSpacing.spacingHorizontalSM,
    'MD': fluentSpacing.spacingHorizontalMD,
    'LG': fluentSpacing.spacingHorizontalLG,
    'XL': fluentSpacing.spacingHorizontalXL,
  },
});

export { fluentColors, fluentTypography, fluentSpacing, fluentBorderRadius, fluentShadows };
