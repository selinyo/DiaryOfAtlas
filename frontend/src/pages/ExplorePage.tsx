import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { CircularProgress, Container, Typography } from '@mui/material';
import { GET_DIARIES_CURSOR, SEARCH_FOR_DIARIES } from '../api/apolloQueries.ts';
import { useLazyQuery, useQuery } from '@apollo/client';
import { useEffect, useRef, useState } from 'react';
import { Diary } from '../models/ApiSchema.ts';
import Searchbar from '../components/Buttons/Searchbar.tsx';

export default function ExplorePage() {
  const [offset, setOffset] = useState(0);
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [initialDiaries, setInitialDiaries] = useState<Diary[]>([]); 
  const [searchTerm, setSearchTerm] = useState<string>('');
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  const { loading, error, data } = useQuery(GET_DIARIES_CURSOR, {
    variables: { limit: 5, offset },
    skip: offset < 0,
  });

  const [getDiariesSearch, { data: searchData, loading: searchLoading, error: searchError }] = 
    useLazyQuery(SEARCH_FOR_DIARIES);

  useEffect(() => {
    if (data?.getDiariesCursor) {
      setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesCursor]);
      setInitialDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesCursor]);
    }
  }, [data]);

  useEffect(() => {
    if (searchTerm) {
      getDiariesSearch({ variables: { title: searchTerm } });
    } else {
      setDiaries(initialDiaries);
    }
  }, [searchTerm, getDiariesSearch, initialDiaries]);

  useEffect(() => {
    if (searchData?.getDiariesSearch) {
      setDiaries(searchData.getDiariesSearch);
    } else if (data?.getDiariesCursor) {
      setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesCursor]);
    }
  }, [data, searchData]);

  useEffect(() => {
    if (loading || error) return;

    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesCursor?.length) {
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

  if (searchLoading && diaries.length === 0) return <p>Loading...</p>;
  if (searchError) return <p>Error: {searchError.message}</p>;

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
      <Searchbar onSearch={(term) => setSearchTerm(term)} />
      <Grid container spacing={6} alignItems="center" justifyContent="center">
        {diaries.length > 0 ? (
          diaries.map((diary: Diary) => (
            <DiaryCard key={diary.id} destination={diary} />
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
