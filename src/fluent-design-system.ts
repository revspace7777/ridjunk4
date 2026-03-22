import { tokens } from '@fluentui/react-components';

/**
 * Export Fluent UI design tokens for use in the application
 * These tokens are also used through Fluent UI components and makeStyles
 */

// Colors from Fluent UI
export const fluentColors = {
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
  colorNeutralStencil1: tokens.colorNeutralStencil1,
  colorNeutralStencil2: tokens.colorNeutralStencil2,

  // Brand colors
  colorBrandForeground1: tokens.colorBrandForeground1,
  colorBrandForeground2: tokens.colorBrandForeground2,
  colorBrandBackground: tokens.colorBrandBackground,
  colorBrandBackgroundHover: tokens.colorBrandBackgroundHover,
  colorBrandBackgroundPressed: tokens.colorBrandBackgroundPressed,

  // Status colors
  colorPaletteRedForeground3: tokens.colorPaletteRedForeground3,
  colorPaletteGreenForeground3: tokens.colorPaletteGreenForeground3,
  colorPaletteYellowForeground3: tokens.colorPaletteYellowForeground3,
  colorPaletteBlueBackground2: tokens.colorPaletteBlueBackground2,
};

// Typography
export const fluentTypography = {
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

// Spacing (using correct single-letter abbreviations)
export const fluentSpacing = {
  spacingHorizontalNone: tokens.spacingHorizontalNone,
  spacingHorizontalXXS: tokens.spacingHorizontalXXS,
  spacingHorizontalXS: tokens.spacingHorizontalXS,
  spacingHorizontalS: tokens.spacingHorizontalS,
  spacingHorizontalM: tokens.spacingHorizontalM,
  spacingHorizontalL: tokens.spacingHorizontalL,
  spacingHorizontalXL: tokens.spacingHorizontalXL,
  spacingHorizontalXXL: tokens.spacingHorizontalXXL,
  spacingVerticalNone: tokens.spacingVerticalNone,
  spacingVerticalXXS: tokens.spacingVerticalXXS,
  spacingVerticalXS: tokens.spacingVerticalXS,
  spacingVerticalS: tokens.spacingVerticalS,
  spacingVerticalM: tokens.spacingVerticalM,
  spacingVerticalL: tokens.spacingVerticalL,
  spacingVerticalXL: tokens.spacingVerticalXL,
  spacingVerticalXXL: tokens.spacingVerticalXXL,
};

// Border radius
export const fluentBorderRadius = {
  borderRadiusNone: tokens.borderRadiusNone,
  borderRadiusSmall: tokens.borderRadiusSmall,
  borderRadiusMedium: tokens.borderRadiusMedium,
  borderRadiusLarge: tokens.borderRadiusLarge,
  borderRadiusXLarge: tokens.borderRadiusXLarge,
  borderRadiusCircular: tokens.borderRadiusCircular,
};

// Shadow tokens
export const fluentShadows = {
  shadow2: tokens.shadow2,
  shadow4: tokens.shadow4,
  shadow8: tokens.shadow8,
  shadow16: tokens.shadow16,
  shadow28: tokens.shadow28,
  shadow64: tokens.shadow64,
};
