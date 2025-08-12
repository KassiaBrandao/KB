// @ts-nocheck
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Home from './pages/home/Home';
import CustomCursor from './components/cursor/CustomCursor';
import { useMediaQuery } from '@mui/material';
import MobileBlocker from './components/mobile/MobileBlocker';


// Criando tema personalizado
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#ff8c00' },
    secondary: { main: '#ff4500' },
    background: { default: '#ffffff' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', borderRadius: '25px' } } },
    MuiCard: { styleOverrides: { root: { borderRadius: '15px' } } },
  },
});

const App = () => {
  const isMobile = useMediaQuery('(max-width:1024px)');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isMobile ? (
        <MobileBlocker />
      ) : (
        <>
          <CustomCursor />
          <Home />
        </>
      )}
    </ThemeProvider>
  );
};

export default App; 