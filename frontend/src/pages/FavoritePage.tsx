import { ObjectId, MongoClient } from 'mongodb';
import Grid from '@mui/material/Grid2';
import DiaryCard from '../components/TravelDiaryCard';
import { Container, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Diary } from '../models/ApiSchema.ts';
import { GET_DIARIES_BY_ID } from '../api/apolloQueries.ts';
import { useQuery } from '@apollo/client';
import { changeFavoriteState } from '../utils/FavoritesUtils.ts';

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
  const [favorites, setFavorites] = useState<Diary[]>([]);
  const [localStorageArr, setLocalStorageArr] = useState<string[]>(JSON.parse(localStorage.getItem('favoriteDiaries')!))
  const { data: data, loading: loading, error: error } = useQuery(GET_DIARIES_BY_ID, {
    variables: { diaryId: localStorageArr}
  });

  useEffect(() => {
    if(data){
      console.log(data!);
      console.log("error" + error);
      console.log("load" + loading);
      console.log(data.getDiariesById)
      setFavorites(data.getDiariesById);
    }
  }, [data,favorites]);
  useEffect(()=>{
      setLocalStorageArr(JSON.parse(localStorage.getItem('favoriteDiaries')!))
  },[data,favorites,localStorageArr])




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
      <Typography variant='h4'
                  sx={{ marginBottom: 3, color: 'text.primary', fontSize: 'calc(10px + 2vw)', fontWeight: 'medium' }}>
        These are your favorites:
      </Typography>
      <Grid alignItems='center' justifyContent='center' container spacing={6} direction='row'>
        {favorites && favorites.length > 0 ? (
          favorites.map((diary: Diary) => <DiaryCard key={diary.id} destination={diary}
                                                     onFavoriteChanged={changeFavoriteState} />)
        ) : (
          <Typography>No diaries available.</Typography>
        )}
      </Grid>
    </Container>
  );
};
