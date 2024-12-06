import DiaryCard from '../components/DiaryCard.tsx';
import { Container, Grid2, Typography, useMediaQuery } from '@mui/material';
import { useEffect} from 'react';
import { Diary } from '../models/ApiSchema.ts';
import { GET_DIARIES_BY_ID } from '../api/apolloQueries.ts';
import { useQuery } from '@apollo/client';
import { useFavoriteStore } from '../store/FavoriteStore.ts';
import { useFilterStore } from '../store/DiariesChangeStore.ts';

/**
 * FavoritePage takes is similar to ExplorePage with
 *  the excpetion of not having additional components.
 *  It uses the FavoriteStore.ts, which has a similar function to DiareisChangeStore.ts
 *  but is only used to FavoritePage.tsx.
 *  There is no lazyQueryUse implemented, so pagination is not yet implemented here
 * @export
 * @return The Page itself as a container of all favorite diaries.
 * */
export default function FavoritePage() {
  const matches = useMediaQuery('(min-width:600px)');
  const {favorites, setFavorites} = useFavoriteStore();
  const {diaries} = useFilterStore();
  const { data: data } = useQuery(GET_DIARIES_BY_ID, {
    variables: { diaryId: JSON.parse(localStorage.getItem('favoriteDiaries')!)},
    fetchPolicy: "network-only"
  });

  useEffect(() => {
    if (data) {
      setFavorites(data.getDiariesById || []);
    } 

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, favorites, diaries]);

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
        aria-label={'Your favorited diaries'}
      > Favorites: 
      </Typography>
        
      <Container maxWidth='xl' sx={{}}>
        <Grid2
          container
          spacing={3}
          alignItems='stretch'
          justifyContent='center'
          sx={{
          }}
        >
          {favorites.length > 0 ? (
            favorites.map((diary: Diary) => {
              return (
                <Grid2
                  key={JSON.stringify(diary._id)}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <DiaryCard showDeleteButton={false} destination={diary} desktop={matches} />
                </Grid2>
              );
            })
          ) : (
            <Typography>No diaries available.</Typography>
          )}
        </Grid2>
      </Container>
    </Container>
  );
}
