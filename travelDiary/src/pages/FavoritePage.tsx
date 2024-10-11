import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import diariesData from '../data/userData.json';
import { Container, Typography } from '@mui/material';

export default function ExplorePage() {
  return (
    <Container maxWidth={false}
               sx={{
                 display: 'flex',
                 flexDirection: 'column',
                 justifyContent: 'center',
                 alignItems: 'center',
                 minHeight: '100vh',
                 margin: '0 auto',
                 overflowY: 'auto',
                 padding: '20px',
                 bgcolor: 'background.default',
               }}
    >
      <Typography variant="h4" sx={{marginBottom: 5, color:"text.primary"}}>Here would all your favorites be, in a nicely ordered formation :D </Typography>
      <Grid alignItems="center" justifyContent="center" container spacing={6} direction="row">
        {<>
          <DiaryCard destination={diariesData[2]} />
          <DiaryCard destination={diariesData[1]} />
        </>
        }
      </Grid>
    </Container>
  );
}