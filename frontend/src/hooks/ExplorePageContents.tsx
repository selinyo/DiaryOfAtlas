import { useLazyQuery } from '@apollo/client';
import { SEARCH_FOR_DIARIES } from '../api/apolloQueries';
import { useEffect, useRef } from 'react';
import { Diary } from '../models/ApiSchema';
import { Container, Grid2, Typography } from '@mui/material';
import DiaryCard from '../components/TravelDiaryCard';
import { useDebounce } from 'use-debounce';
import { useFilterStore } from '../store/DiariesChangeStore';

const ExplorePageContents = () => {
  const { diaries, setDiaries } = useFilterStore();
  const { country } = useFilterStore();
  const { continent } = useFilterStore();
  const { searchTerm } = useFilterStore();
  const { offset, setOffset } = useFilterStore();
  const { sorting } = useFilterStore();

  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const [debounceTerm] = useDebounce(searchTerm, 500);

  const [getDiariesSearch, { data: data, loading: loading, error: error }] = useLazyQuery(SEARCH_FOR_DIARIES, {
    variables: { searchTerm: debounceTerm, offset: offset, sorting, country: country, continent: continent },
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    if (country || continent || searchTerm) {
      getDiariesSearch({
        variables: { term: debounceTerm, limit: 4, offset: offset, country, continent, sorting },
      });
    } else {
      getDiariesSearch({
        variables: { limit: 4, offset: offset, sorting },
      });
    }
  }, [debounceTerm, offset, country, continent, sorting]);

  useEffect(() => {
    if (data?.getDiariesSearch) {
      if (offset == 0) {
        setDiaries(data?.getDiariesSearch);
      } else {
        setDiaries([...diaries, ...data.getDiariesSearch]);
      }
    }
  }, [data]);

  // Handles pagination of the diaries
  useEffect(() => {
    if (loading || error) return;
    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesSearch?.length) {
          setOffset(offset + 4); // Load more data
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
      observerInstance.disconnect();
    };
  }, [loading, error, data]);

  return (
    <Container maxWidth="xl">
      <Grid2
        container
        spacing={3}
        alignItems="stretch"
        justifyContent="center"
        sx={{
          padding: '16px',
        }}
      >
        {diaries.length > 0 ? (
          diaries.map((diary: Diary) => {
            return (
              <Grid2
                key={diary.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <DiaryCard destination={diary} />
              </Grid2>
            );
          })
        ) : (
          <Typography>No diaries available.</Typography>
        )}
      </Grid2>
      <div ref={lastItemRef} style={{ visibility: 'hidden', height: '1px' }} />
    </Container>
  );
};

export default ExplorePageContents;
