import { useLazyQuery } from '@apollo/client';
import { SEARCH_FOR_DIARIES } from '../api/apolloQueries';
import { useEffect, useRef, useState } from 'react';
import { Diary } from '../models/ApiSchema';
import { Box, CircularProgress, Container, Grid2, Typography, useMediaQuery } from '@mui/material';
import DiaryCard from '../components/DiaryCard.tsx';
import { useDebounce } from 'use-debounce';
import { useFilterStore } from '../store/DiariesChangeStore';
import { ObjectId } from 'mongodb';
import { useFavoriteStore } from '../store/FavoriteStore.ts';

/**
 * ExplorePageContents is the component that fetches data with the different global states of DiariesChangeStore.ts
 * and renders DiaryCards based on these states, and the users interaction.
 * The main logic of the website's frontend and DiaryCard rendering aspect resides within this file, and uses
 * SEARCH_FOR_DIARIES to fetch data from the backend, and renders them fully in the frontend via use of global states.
 * @default
 * @export
 * @const
 * */
const ExplorePageContents = () => {
  /**
   * These Constants below are used as global states to help render and
   * dynamically update the fetching of data and rendering of DiaryCard
   * based on differing input such as filtering, sorting, searching, pageination.
   * @const
   * */
  const { diaries, setDiaries, country, continent, searchTerm, offset, setOffset, sorting } = useFilterStore();

  const { favorites } = useFavoriteStore();

  const currentRef = useRef<HTMLDivElement | null>(null);
  /**
   * Matches here is to see what kind of viewport the user has, and allows the application to render components differently based on that.
   * There is different DiaryCards for the mobile version and the desktop version.
   * @const
   * */
  const matches = useMediaQuery('(min-width:600px)');

  /** lastItemRef is used as a reference for the IntersectionObserver, and gives the indication
   *  for when the pagination should activate and more data will be loaded with getDiariesSearch
   *  @const
   * */
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  /**
   * debounceTerm is used to delay the search activation to avoid
   * query for data multiple times through the typing of the users search
   * the value can be either string or zero
   * @const
   * */
  const [debounceTerm] = useDebounce(searchTerm, 500);

  /**
   * getDiariesSearch is the useLazyquery to fetch data from the MongoDB,
   * where the variables used are useFilterStore() from {DiareisChangesStore.ts}
   * and input from the user via. interaction of the frontend.
   * useLazyQuery is to both hold of from excessive data fetching,
   * but also to let us use it whenever we deem it necessary by calling the function getDiariesSearch(
   *   variables:
   * )
   * @const getDiariesSearch
   * @useLazyQuery getDiariesSearch()
   * */
  const [getDiariesSearch, { data: data, loading: loading, error: error }] = useLazyQuery(SEARCH_FOR_DIARIES, {
    variables: { searchTerm: debounceTerm, offset: offset, sorting, country: country, continent: continent },
    fetchPolicy: 'network-only',
  });

  /**
   * The useEffect is used to call the function getDiariesSearch whenever
   * one of the different depndencies will change state, allowing it to dynamically
   * and automatically re-render components based on the input.
   * @useEffect [debounceTerm, offset, country, continent, sorting, diaries]
   * */
  useEffect(() => {
    getDiariesSearch({
      variables: { term: debounceTerm, limit: 3, offset: offset, country, continent, sorting },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounceTerm, country, continent, sorting, offset, diaries, favorites]);

  /**
   * The useEffect is used to see through the data, first confirming it exists
   * then if offset is at 0, this will mean that you can change the whole of
   * Diaries[] without fear of losing and previously stored diaries,
   * otherwise you simply add it onto the already existing diaries.
   * Also using addedDiaryIds to ensure pagination does not make duplicates
   * on rerenders with offset kept
   * @useEffect Data
   * */
  const addedDiaryIds = useRef(new Set(diaries.map((diary) => diary._id)));
  useEffect(() => {
    if (data?.getDiariesSearch) {
      const newDiaries = data.getDiariesSearch.result;
      if (offset === 0) {
        setDiaries(newDiaries);
        addedDiaryIds.current = new Set(newDiaries.map((diary: { _id: ObjectId }) => diary._id));
      } else {
        const uniqueNewDiaries = newDiaries.filter((diary: { _id: ObjectId }) => {
          if (!addedDiaryIds.current.has(diary._id)) {
            addedDiaryIds.current.add(diary._id);
            return true;
          }
          return false;
        });
        setDiaries([...diaries, ...uniqueNewDiaries]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, offset]);

  /**
   * State and effect to manage the visibility of the loading spinner based on the `loading` state
   * and the fetched data. It tracks when data is loading, when the maximum number of results is reached,
   * and automatically hides the loading spinner after a timeout when everything is loaded.
   *
   * @state showLoading - Boolean state indicating whether the loading spinner should be visible.
   * @state setShowLoading - Function to update the visibility of the loading spinner.
   *
   * @effect The effect triggers whenever the `loading` state, `data.getDiariesSearch.result`,
   * and `data.getDiariesSearch.max` change.
   * - When `loading` is true, the spinner is shown.
   * - If `loading` is false, the effect checks if the maximum number of results has been reached
   *   and hides the spinner if so.
   * - A timeout of 1000ms is set to hide the spinner after data has finished loading.
   *
   * @returns {void} - This effect does not return anything. It manages the loading spinner visibility.
   */

  const [showLoading, setShowLoading] = useState<boolean>(false);

  useEffect(() => {
    if (loading) {
      setShowLoading(true);
    }

    if (!loading) {
      const maxLengthReached = data?.getDiariesSearch?.result.length === data?.getDiariesSearch?.max;
      if (maxLengthReached) {
        setShowLoading(false);
      }

      const loadingTimeout = setTimeout(() => {
        setShowLoading(false);
      }, 1000);

      return () => clearTimeout(loadingTimeout);
    }
  }, [loading, data?.getDiariesSearch?.result, data?.getDiariesSearch?.max]);
  /**
   * This useEffect is made to handle the IntersectionObserver, where it simply
   * checks if you are viewing the invisible DIV element at the bottom of the page
   * and sets the Offset to be +4, for each time you do so, this also triggers a data
   * load as well as a render of new components, pushing the div down once more.
   * It also handles unobserving and reobsvering of the invisible div
   * This only triggers if a new data load is triggered, aka. a different page,
   * a different search or a different filter/sorting.
   * @useEffect [loading, error, data]
   * */

  let debounceTimeout: string | number | NodeJS.Timeout | undefined;
  useEffect(() => {
    if (error) return;
    const observerInstance = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && data?.getDiariesSearch.result.length) {
          clearTimeout(debounceTimeout);
          // eslint-disable-next-line react-hooks/exhaustive-deps
          debounceTimeout = setTimeout(() => {
            setOffset(offset + 3); // Load more data by increasing the offset
          }, 300);
        }
      });
    });
    /**
     *  CurrentRef is the current of the lastItmeRef,
     *  and says that if it exists, observe the instance
     * @const currentRef
     */
    currentRef.current = lastItemRef.current;
    if (currentRef.current) {
      observerInstance.observe(currentRef.current);
    }

    /**
     * This return function checks if div is still being observed, unobserve it and disconnect the
     * IntersectionObserver Instance, and continue. This is to avoid rerendering infinitely at the same
     * div observation, and allow a smooth pagination.
     * @function
     */
    return () => {
      if (currentRef.current) {
        observerInstance.unobserve(currentRef.current);
      }
      observerInstance.disconnect();
    };
  }, [loading, error, data]);

  /***
   * The return of the .tsx file, a simple Container Grid
   * that maps all the data if it has a length of more than 0
   * if not, it return a simple sentence of No Diaries Available
   * and the invisible DIV is also at the bottom of the Container.
   */

  return (
    <Container maxWidth="xl" aria-label={'Explore Page Content, Click on different cards to get to them'}>
      <Typography
        aria-label={'Counter'}
        sx={{ color: 'primary.contrastText', margin: '0 auto', textAlign: 'center', padding: 3 }}
      >
        Showing {diaries.length} of total {data?.getDiariesSearch.max}
      </Typography>
      <Grid2 container spacing={3} alignItems="stretch" justifyContent="center" sx={{}}>
        {diaries.length > 0 ? (
          diaries.map((diary: Diary) => {
            return (
              <Grid2
                key={JSON.stringify(diary._id)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <DiaryCard destination={diary} desktop={matches} />
              </Grid2>
            );
          })
        ) : (
          <Typography>No diaries available.</Typography>
        )}
      </Grid2>
      {(loading || showLoading) && (
        <Box display="flex" justifyContent="center" mt={10}>
          <CircularProgress sx={{ color: 'primary.contrastText' }} />
        </Box>
      )}
      <div ref={lastItemRef} style={{ visibility: 'hidden', height: '1px' }} />
    </Container>
  );
};
export default ExplorePageContents;
