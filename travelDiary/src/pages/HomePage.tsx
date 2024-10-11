import hijabigworl from '../assets/hijabigworl.jpg';
import { Box, Container } from '@mui/material';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <Container maxWidth={false} sx={{
        bgcolor: 'background.default',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'row',
        color: 'text.primary',
        overflowY: 'hidden',
        overflowX: 'hidden',
        alignItems: 'center',
      }}>
        <Box sx={{
          flexDirection: 'column',
          mx: '1vw',
          width:'100vw',
          pr: '20vw',
          pd: '2px',

        }}>
          <Typography variant={'h2'}
                      sx={{  my:2,
                            }}>
            Welcome to Diary of Atlas
          </Typography>
          <Button
            key={'Explore'}
            onClick={() => navigate('/LoginPage')}
            sx={{
              bgcolor: 'primary.main',
              my:2,
              mx: 2, color: 'inherit', display: 'block',
              borderRadius: 8,
              fontWeight: 800,
            }}
          >
            Login or Register?
          </Button>
          <Typography variant={'h5'} sx={{  my:2,
          }}>
            Explore mindful locations, demure behaviours and the human nature of expression.
            Take a step into wonderful experiences, from sunny deserts to snow cold rainforests.
          </Typography>


          <Button
            key={'Explore'}
            onClick={() => navigate('/ExplorePage')}
            sx={{
              bgcolor: 'primary.main',
              my:2,
              mx: 2, color: 'inherit', display: 'block',
              borderRadius: 8, fontWeight:600, }}
          >
            Explore Your Next Inspiration Today
          </Button>
        </Box>
        <Box
          component={'img'}
          src={hijabigworl}
          alt={'Zeynep Uluc, September 3rd, 2024'}
          sx={
          {
            display: 'flex',
            '@media (max-width: 780px)': {
              display: 'none'
            },
            position: 'right',
            height: '100vh',
          }
        }>
        </Box>
      </Container>

    </>
  );

}