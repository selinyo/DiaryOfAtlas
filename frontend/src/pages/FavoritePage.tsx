import DiaryCard from '../components/DiaryCard.tsx';
import { Container, Grid2, Typography, useMediaQuery } from '@mui/material';
import { useEffect} from 'react';
import { Diary } from '../models/ApiSchema.ts';
import { GET_DIARIES_BY_ID } from '../api/apolloQueries.ts';
import { useQuery } from '@apollo/client';
import { useFavoriteStore } from '../store/FavoriteStore.ts';
import Searchbar from '../components/Buttons/Searchbar.tsx';
export default function FavoritePage() {
  //const readFileAsync = util.promisify(fs.readFile)
  /*
    function fetchFavoriteRecipes() {
      let arr: Diary[] = [];
      let likedDiaries: Diary[] = [];

      // Favorited diaries will be added to localStorage.
      // So, on render, the component will fetch the diaries from localStorage
      // and render them.
      try {
        const storedFavorites = localStorage.getItem('favoriteDiaries');
        if (storedFavorites) {
          arr = JSON.parse(storedFavorites);
          likedDiaries = data;
        }
      } catch (e) {
        console.error('Error parsing favorites from localStorage', e);
      }
      setFavorites(likedDiaries);
    }
  */
  const matches = useMediaQuery('(min-width:600px)');
  const {favorites, setFavorites} = useFavoriteStore();
  const { data: data} = useQuery(GET_DIARIES_BY_ID, {
    variables: { diaryId: JSON.parse(localStorage.getItem('favoriteDiaries')!)},
    fetchPolicy: "network-only"
  });

  useEffect(() => {

    if (data) {
      setFavorites(data.getDiariesById);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, favorites]);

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
      </Typography>
      <Searchbar />
        <Typography
          variant="h4"
          sx={{ marginBottom: 3, color: 'text.primary', fontSize: 'calc(10px + 2vw)', fontWeight: 'medium' }}
        >
          These are your favorites:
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
          {data?.getDiariesById.length > 0 ? (
            data?.getDiariesById.map((diary: Diary) => {
              return (
                <Grid2
                  key={diary.id}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column'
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
      </Container>
    </Container>
  );
}
