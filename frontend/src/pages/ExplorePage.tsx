import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { CircularProgress, Container, Typography } from '@mui/material';
import { GET_DIARIES_CURSOR } from '../api/apolloQueries.ts';
import { useQuery } from '@apollo/client';
import { useEffect, useRef, useState } from 'react';
import { Diary } from '../models/ApiSchema.ts';

export default function ExplorePage() {
  const [offset, setOffset] = useState(0);
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [favorites, setFavorites] = useState<Diary[]>([]);
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  const { loading, error, data } = useQuery(GET_DIARIES_CURSOR, {
    variables: { limit: 5, offset },
    skip: offset < 0,
  });

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(storedFavorites);
  }, []);

  useEffect(() => {
    if (data?.getDiariesCursor) {
      setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesCursor]);
    }
  }, [data]);

  useEffect(() => {
    localStorage.setItem('favorites',JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (loading || error) return;

    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesCursor.length > 0) {
          setOffset((prev) => prev + 5); // Load more data
        }
      });
    });
    const currentRef = lastItemRef.current;

    if (currentRef) {
      observerInstance.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observerInstance.unobserve(currentRef);
      }
    };
  }, [loading, error, data]);

  if (loading && diaries.length === 0) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <Container
      maxWidth={false}
      className={'scrollArea'}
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
        Explore diaries written by different users:
      </Typography>
      <Grid alignItems="center" justifyContent="center" container spacing={6} direction="row">
        {diaries.length > 0 ? (
          diaries.map((diary: Diary) => (
            <DiaryCard
              key={diary.id}
              destination={diary}
            />
          ))
        ) : (
          <Typography>No diaries available.</Typography>
        )}
      </Grid>
      {loading && <CircularProgress sx={{ margin: '10px' }} />}
      <div ref={lastItemRef} style={{ visibility: 'hidden', height: '1px' }} />
    </Container>
  );
}
