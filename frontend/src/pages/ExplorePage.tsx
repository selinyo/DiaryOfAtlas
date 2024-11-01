import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { CircularProgress, Container, Typography } from '@mui/material';
import { SEARCH_FOR_DIARIES } from '../api/apolloQueries.ts';
import { useLazyQuery } from '@apollo/client';
import { useEffect, useRef, useState } from 'react';
import { Diary } from '../models/ApiSchema.ts';
import Searchbar from '../components/Buttons/Searchbar.tsx';

/**Use Query for data results for GET_DIARIES_CURSOR
 * The initial loading of data, and will be set to 0
 * and reset when the term search is empty
 *
 const { loading, error, data } = useQuery(GET_DIARIES_CURSOR, {
    variables: { limit: 5, offset },
    skip: offset < 0,
  });
 /**Use Effect for the UseQuery GET_DIARIES_CURSOR.
 * This dynamically updates every time data changes, meaning the pagination
 * bring it lower and increments the offest by the limit amount.
 *
 useEffect(() => {
    if (data?.getDiariesCursor) {
      setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesCursor]);
    }
  }, [data]);
 */


/**useEFfect for diaries search, which updates and calls on getDiariesSearch
 * , this will then update and set diaries to be the result of the query.
 *    Set offset to 0, and also diaries to be the
 * */
/*
function callSearchData(term: string){
  setSearchTerm(term);
  if(searchTerm != ""){
    setOffset(0)
    getDiariesSearch({ variables: { term: searchTerm, offset: offset, limit:5} });
    setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesSearch]);
  }else{
    setOffset(0)
    getDiariesSearch({ variables: { term: "", offset: offset, limit:5} });
    setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesSearch]);
  }
}
*/

export default function ExplorePage() {
  const [offset, setOffset] = useState(0);
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  /**useLazyQuery allows for data to wait for laod before the OK
   * the search has added pagination functionality simialar to cursor
   * starts with '', limit:5 and offest as their variables.
   * */
  const [getDiariesSearch, { data: data, loading: loading, error: error }] =
    useLazyQuery(SEARCH_FOR_DIARIES, {
      variables: { term: searchTerm, limit: 4, offset: offset }
    });


  useEffect(() => {
    if (searchTerm) {
      getDiariesSearch(
        { variables: { term: searchTerm, limit: 4, offset: offset } });
    } else {
      getDiariesSearch(
        { variables: { term: searchTerm, limit: 4, offset: offset } });
    }
  }, [searchTerm, getDiariesSearch, offset]);


  useEffect(() => {
    if (data?.getDiariesSearch) {
      if(offset === 0 ){
        setDiaries(data?.getDiariesSearch)
      }
      else{
        setDiaries((prevDiaries) => [...prevDiaries, ...data.getDiariesSearch]);
      }
    }
  }, [data]);



  useEffect(() => {
    if (loading || error) return;

    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesSearch?.length) {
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
        bgcolor: 'background.default'
      }}
    >
      <Typography variant='h4' sx={{ marginBottom: 5, color: 'text.primary', fontSize:"calc(10px + 2vw)",fontWeight: 'medium'}}>
        Explore diaries written by different users:
      </Typography>
      <Searchbar onSearch={(term) => {
        setSearchTerm(term);
        setOffset(0);
      }} />
      <Grid container spacing={6} alignItems='center' justifyContent='center'>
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
