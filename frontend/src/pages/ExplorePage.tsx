import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import diariesData from '../data/userData.json';
import { Container, Typography } from '@mui/material';
import { GET_COUNTRIES } from '../api/apolloQueries';
import { useQuery } from '@apollo/client';

export default function ExplorePage() {
  const { loading, error, data } = useQuery(GET_COUNTRIES);

  // Handle loading state
  if (loading) return <p>Loading...</p>;

  // Handle error state
  if (error) return <p>Error: {error.message}</p>;

  return (
    <Container
      maxWidth={false}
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
      {data.getCountries.map((country: { _id: string; Country: string }) => (
        <h3 key={country._id}>{country.Country}</h3>
      ))}

      <Typography variant="h4" sx={{ marginBottom: 5, color: 'text.primary' }}>
        Explore diaries written by different users:{' '}
      </Typography>
      <Grid alignItems="center" justifyContent="center" container spacing={6} direction="row">
        {diariesData.map((diary) => (
          <DiaryCard destination={diary} />
        ))}
      </Grid>
    </Container>
  );
}
