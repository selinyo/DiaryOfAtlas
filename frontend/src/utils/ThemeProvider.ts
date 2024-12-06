import { createTheme } from '@mui/material/styles';


/***
 * The ThemeProvider used from MUI is
 *  what gives us the ability to universally form
 *  and provide the same color palette for all componenents and pages,
 *  giving a uniform design.
 * @const
 * @export
 */

export const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#F4A261',
          dark: '#E97C61',
          light: '#E9C46A',
          contrastText: '#000000',
        },
        secondary: {
          main: '#EFB366',
          dark: '#F1965D',
          light: '#E9C46A',
          contrastText: '#000000',
        },
        background: {
          paper: '#E9C46A',
          default: '#FCF1EE',
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#1d3d42',
          dark: '#253438',
          light: '#1f4441',
          contrastText: '#efefef',
        },
        secondary: {
          main: '#253b39',
          dark: '#1a3134',
          light: '#1f423e',
          contrastText: '#efefef',
        },
        background: {
          default: '#1c2f2e',
        },
      },
    },
  },
});
