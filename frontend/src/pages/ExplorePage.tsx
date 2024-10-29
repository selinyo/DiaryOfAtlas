import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { Container, Typography } from '@mui/material';
import { GET_DIARIES } from '../api/apolloQueries.ts';
import { useQuery } from '@apollo/client';
import React, { useState } from 'react';
import { Diary } from "../models/apischema.ts";

export default function ExplorePage() {

  const [cursor, setCursor] = useState<string | null>(null);

 const { loading, error, data } = useQuery(GET_DIARIES);
 /* const { loading, error, fetchMore } = useQuery(GET_DIARIES, {
    variables: {
      first: 4,
      after: cursor,
      filterBySize: filterBySize || undefined,
    },
    fetchPolicy: 'network-only',
  });
  const handleLoadMore = () => {

  }
*/
  if (loading) return <p>Loading...</p>;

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
      <Typography variant="h4" sx={{ marginBottom: 5, color: 'text.primary' }}>
        Explore diaries written by different users:{' '}
      </Typography>
      <Grid alignItems="center" justifyContent="center" container spacing={6} direction="row">
        {data.getDiaries.map((Diary: Diary) => (
          <DiaryCard destination={Diary} />
        ))}
      </Grid>
    </Container>
  );
}
