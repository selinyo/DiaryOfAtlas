import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
//@ts-ignore
import ShareIcon from '@mui/icons-material/Share';
import { Diary } from '../models/ApiSchema.ts';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { DeleteButton } from './Buttons/DeleteButton.tsx';
import { UpdateButton } from './Buttons/UpdateButton.tsx';
import FavoriteButton from './Buttons/FavoriteButton.tsx';

export default function DiaryCard(
  { destination, onFavoriteChanged, desktop }: {
    destination: Diary;
    onFavoriteChanged?: () => void;
    desktop?: boolean
  }) {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate('/DiaryPage', { state: { diary: destination } });
  };

  return (
    <>
        <Card
          className={destination.title}
          sx={{
            bgcolor: 'secondary.dark',
            padding: 5,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            width: '20rem',
            borderRadius: '10px',
            height: '50vh',
            transition: 'transform 0.2s ease',
            '&:hover': {
              transform: 'scale(1.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
            }
          }}
        >
          <CardHeader height='50vh' sx={{ display: 'flex', flexDirection: 'column' }} title={''} />
          <Typography variant={'h5'} sx={{
            fontSize: 'calc(12px + 1vw)', overflow: 'hidden'
          }}>{destination.title}</Typography>
          <CardMedia
            component='img'
            height='194vh'
            image={destination.img!}
            alt={destination.title}
            sx={{ margin: '0 auto', justifyContent: 'center' }}
          />
          <CardContent>
            <Typography variant='body2' sx={{ color: 'primary.contrastText' }}>
              Made by: {destination.username}
            </Typography>
            <Typography variant='body2' sx={{ color: 'primary.contrastText' }}>
              Continent: {destination.continent}
            </Typography>
            <Typography variant='body2' sx={{ color: 'primary.contrastText' }}>
              Country: {destination.country}
            </Typography>
          </CardContent>
          <CardActions disableSpacing sx={{ justifyContent: 'center' }}>
            <FavoriteButton Diary={destination} onFavoriteChanged={onFavoriteChanged} />
            <UpdateButton diaryId={JSON.stringify(destination._id)} />
            <DeleteButton diary={destination} />
            <Button onClick={handleReadMore} color={'inherit'} size='medium'>Click to read more</Button>
          </CardActions>
        </Card>
    </>
  );
}

