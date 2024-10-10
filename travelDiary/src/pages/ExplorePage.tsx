import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import diariesData from '../data/userData.json';
import { Container } from '@mui/material';

export default function ResponsiveGrid() {
  return (
    <Container
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        maxWidth: '100vw',
        position: "absolute"
      }}
    >
        <Grid justifyContent="center" alignItems="center" container spacing={6} direction="row">
          {diariesData.map((diary, index) => (
            <Grid key={index} >
              <DiaryCard destination={diary} />
            </Grid>
          ))}
        </Grid>
    </Container>
  );
}
