import { theme } from '../theme';

const c = theme.colors; // official BACHAT palette from @bachat/shared

export const colors = {
  ...c,                      // primary #173B32, secondary #E5A52B, background #F5F3EC, text, muted, border, white
  accent: c.secondary,       // yellow #E5A52B
  bg: c.background,          // off-white #F5F3EC
  surface: '#ECE9DD',        // light tint of the off-white (inputs, chips, upload boxes)
  success: '#2E9B3F',        // not in the shared palette yet
  error: '#D33A3A',          // not in the shared palette yet
};
