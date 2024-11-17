import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { CircularProgress, Container, Typography } from '@mui/material';
import { SEARCH_FOR_DIARIES } from '../api/apolloQueries.ts';
import { useLazyQuery } from '@apollo/client';
import { useEffect, useRef, useState } from 'react';
import { Diary } from '../models/ApiSchema.ts';
import Searchbar from '../components/Buttons/Searchbar.tsx';
import SortingButton from '../components/Buttons/SortingButton.tsx';
//@ts-ignore
import FilterButton from '../components/Buttons/FilterButton.tsx';

export default function ExplorePage() {
  const [offset, setOffset] = useState(0);
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sorting, setSorting] = useState<string>('');
  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const [country, setCountry] = useState<string>('');
  const [continent, setContinent] = useState<string>('');

  const handleSorting = (criteria: string) => {
    setSorting(criteria);
    setOffset(0);
  };

  const handleFilterChange = (newCountry: string, newContinent: string) => {
    setCountry(newCountry);
    setContinent(newContinent);
    setOffset(0);
    getDiariesSearch({
      variables: { term: searchTerm, limit: 4, offset: 0, country: newCountry, continent: newContinent, sorting },
    });
  };

  /**useLazyQuery allows for data to wait for laod before the OK
   * the search has added pagination functionality simialar to cursor
   * starts with '', limit:5 and offest as their variables.
   * */
  const [getDiariesSearch, { data: data, loading: loading, error: error }] = useLazyQuery(SEARCH_FOR_DIARIES, {
    variables: { term: searchTerm, limit: 4, offset: offset, sorting, country: country, continent: continent },
    fetchPolicy: 'network-only'
  });

  useEffect(() => {
    if (country || continent || searchTerm) {
      getDiariesSearch({
        variables: { term: searchTerm, limit: 4, offset, country, continent, sorting },
      });
    } else{
      getDiariesSearch({
        variables: { limit: 4, offset, sorting },
      });
    }
  }, [searchTerm, getDiariesSearch, offset, country, continent, sorting]);

  useEffect(() => {
    if (data?.getDiariesSearch) {
      if (offset == 0) {
        setDiaries(data?.getDiariesSearch);
      } else {
        setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesSearch]);
      }
    }
  }, [data]);

  // Handles pagination of the diaries
  useEffect(() => {
    if (loading || error) return;
    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesSearch?.length) {
          setOffset((prev) => prev + 4); // Load more data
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
      <Typography
        variant="h4"
        sx={{ marginBottom: 5, color: 'text.primary', fontSize: 'calc(10px + 2vw)', fontWeight: 'medium' }}
      >
        Explore diaries written by different users:
      </Typography>
      <FilterButton
        country={country}
        continent={continent}
        onFilterChange={handleFilterChange}
      />
      <SortingButton onClick={handleSorting} />
      <Searchbar
        onSearch={(term) => {
          setSearchTerm(term);
          setOffset(0);
        }}
      />
      <Grid container spacing={6} alignItems="center" justifyContent="center">
        {diaries.length > 0 ? (
          diaries.map((diary: Diary) => <DiaryCard key={diary.id} destination={diary} />)
        ) : (
          <Typography>No diaries available.</Typography>
        )}
      </Grid>
      {loading && <CircularProgress sx={{ margin: '10px' }} />}
      <div ref={lastItemRef} style={{ visibility: 'hidden', height: '1px' }} />
    </Container>
  );
}
