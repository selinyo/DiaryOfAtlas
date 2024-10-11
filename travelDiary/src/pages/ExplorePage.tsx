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
        margin: '0 auto',
        overflowY: 'auto',
        padding: '20px',
      }}
    >
      <Grid alignItems="center" justifyContent="center" container spacing={6} direction="row">
        {diariesData.map((diary, index) => (
            <DiaryCard destination={diary} />
        ))}
      </Grid>
    </Container>
  );
}
