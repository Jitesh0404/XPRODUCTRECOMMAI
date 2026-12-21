import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode) {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: '#6256D8' },
      background: {
        default: dark ? '#17181C' : '#F4F5F8',
        paper: dark ? '#222327' : '#FFFFFF',
      },
      text: {
        primary: dark ? '#F7F7F8' : '#202124',
        secondary: dark ? '#B9BBC2' : '#70747C',
      },
    },
    typography: {
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
      h1: { fontSize: 'clamp(1.35rem, 2vw, 1.75rem)', fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 700 },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: { styleOverrides: { root: { boxShadow: 'none' } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
  });
}
