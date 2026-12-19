import { theme } from '../theme';

// Colors matched to the final design image.
// The two greens/yellow are estimated by eye: ask the designer for the exact codes.
export const colors = {
  ...theme.colors,
  primary: '#1B6B3A',      // main green (buttons)
  primaryDark: '#0F4A27',  // dark green (hero cards)
  accent: '#F5A623',       // yellow button
  secondary: '#F5A623',
  bg: '#FFFFFF',
  surface: '#F4F6F2',      // light grey-green (inputs, chips, upload boxes)
  border: '#E2E5E0',
  success: '#2E9B3F',
  error: '#D33A3A',
};
