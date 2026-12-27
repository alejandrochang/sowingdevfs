import { createTheme } from '@mui/material/styles';

const sans = 'var(--font-sans), system-ui, sans-serif';
const serif = 'var(--font-serif), Georgia, serif';

// Mirrors the colour tokens in globals.css for the MUI-based pages.
const theme = createTheme({
  palette: {
    primary: { main: '#3c7a3b' },
    text: { primary: '#1e3226', secondary: '#4a5e52' },
    background: { default: '#d6e8f0', paper: '#ffffff' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: sans,
    h4: { fontFamily: serif, fontWeight: 400 },
    h5: { fontFamily: serif, fontWeight: 400, fontSize: '2.25rem' },
    body2: { fontSize: '1rem', lineHeight: 1.7 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1.0625rem' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: '12px 28px' },
        containedPrimary: {
          backgroundColor: '#1e3226',
          '&:hover': { backgroundColor: '#3c7a3b' },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: '#ffffff' } },
    },
  },
});

export default theme;
