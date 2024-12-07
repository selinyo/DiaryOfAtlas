import hijabigworl from '../assets/hijabigworl.jpg';
import { Box, Container } from '@mui/material';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useUserSettingsStore } from '../store/UserSettingsStore';

/**
 * The `HomePage` file is the starting page of the application.
 * It contains the navbar like all other files, but also
 * an image in desktop mode (removed in mobile) and
 * a button to help navigate quickly to ExplorePage.
 * The page is styled like all other components using Emotion UI
 * @export
 */
export default function HomePage() {
  const { greenMode, isLoggedIn } = useUserSettingsStore();
  const navigate = useNavigate();
  return (
    <>
      <Container
        aria-label={'HomePage Content'}
        disableGutters
        maxWidth={false}
        sx={{
          bgcolor: 'background.default',
          width: '100vw',
          height: '100vh',
          display: 'flex',
          flexDirection: 'row',
          color: 'text.primary',
          overflow: 'hidden',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            flexDirection: 'column',
            width: '100vw',
            pr: '20vw',
            pd: '2px',
            mx: 2,
          }}
        >
          {/* Title and Description */}
          <Typography
            tabIndex={0}
            aria-label={'Title'}
            id={'title'}
            variant={'h2'}
            sx={{ fontSize: 'calc(30px + 2vw)', color: 'inherit' }}
          >
            Welcome to Diary of Atlas
          </Typography>
          <Typography
            tabIndex={0}
            aria-label={'Site Description'}
            variant={'h5'}
            sx={{ my: 2, fontSize: 'calc(20px + 1vw)' }}
          >
            Explore mindful locations, demure behaviours and the human nature of expression. Take a step into wonderful
            experiences, from sunny deserts to snow cold rainforests.
          </Typography>

          <Button
            tabIndex={0}
            aria-label={'Explore content on site by pressing enter'}
            key={'Explore'}
            onClick={isLoggedIn ? () => navigate('/ExplorePage') : () => navigate('/LoginPage')}
            sx={{
              backgroundColor: 'primary.main',
              '&:hover': {
                backgroundColor: 'primary.dark',
                color: 'secondary.light',
              },
              '&:active': {
                backgroundColor: 'primary.dark',
                color: 'secondary.light',
              },
              my: 2,
              mx: 2,
              display: 'block',
              borderRadius: 8,
              fontWeight: 600,
              color: 'inherit',
            }}
          >
            Explore Your Next Inspiration Today
          </Button>
        </Box>
        <Box
          tabIndex={0}
          aria-label={'Picture of woman smiling sunny on homepage'}
          component={'img'}
          src={greenMode ? '' : hijabigworl}
          alt={greenMode ? '' : 'Zeynep Uluc, September 3rd, 2024'}
          sx={{
            display: 'flex',
            '@media (max-width: 780px)': {
              display: 'none',
            },
            position: 'right',
            height: '100vh',
          }}
        ></Box>
      </Container>
    </>
  );
}
