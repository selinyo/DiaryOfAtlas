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

export default function TravelDiaryCard(
  {destination, onFavoriteChanged}: {destination: Diary; onFavoriteChanged?: () => void;}) {
  const { country, continent, title, img, username } = destination;
  const imageUrl = img as string;

  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate('/DiaryPage', { state: { diary: destination } });
  };

  return (
    <Card
      sx={{
        bgcolor: 'secondary.dark',
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        width: '20rem',
        borderRadius: '10px',
        transition: 'transform 0.2s ease',
        '&:hover': {
          transform: 'scale(1.1)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        },
      }}
    >
      <CardHeader height="50vh" sx={{ display: 'flex', flexDirection: 'column' }} title={username} />
      <CardMedia
        component="img"
        height="194vh"
        image={imageUrl}
        alt={title}
        sx={{ margin: '0 auto', justifyContent: 'center' }}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Diary Title: {title} <br />
          Continent: {continent} <br />
          Country: {country} <br />
        </Typography>
      </CardContent>
      <CardActions disableSpacing sx={{ justifyContent: 'center' }}>
        <FavoriteButton Diary={destination} onFavoriteChanged={onFavoriteChanged}/>
        <UpdateButton diaryId={JSON.stringify(destination._id)}/>
        <DeleteButton diary={destination} />
        <Button onClick={handleReadMore} color={'inherit'} size="medium">
          Click to read more
        </Button>
      </CardActions>
    </Card>
  );
}

