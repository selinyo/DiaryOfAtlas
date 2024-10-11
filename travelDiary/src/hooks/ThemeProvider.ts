import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  colorSchemes: {
    light: true,
    dark: true,
  },
  palette: {
    primary: {
      main: '#F4A261',
      dark: '#E97C61',
      light: '#E9C46A',
      contrastText: '#000000',
    },
    secondary: {
      main: '#275C62',
      dark: '#264653',
      light: '#287271',
      contrastText: '#FFFFFF',
    },
    background:{
      paper: '#298880',
      default: '#FCF1EE',
    }
  },
})