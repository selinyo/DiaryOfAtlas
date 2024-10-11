import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import { Destination } from '../models/apischema';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function TravelDiaryCard({ destination }: { destination: Destination }) {
  const { country, continent, title, author, date, img } = destination;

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
      <CardHeader
        height="50vh"
        sx={{ display: 'flex', flexDirection: 'column' }}
        title={author.name}
        subheader={date}
      />
      <CardMedia
        component="img"
        height="194vh"
        image={img}
        alt={title}
        sx={{ margin: '0 auto', justifyContent: 'center' }}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Diary Title: {title} <br />
          Continent: {continent.name} <br />
          Country: {country.name} {country.emoji} <br />
        </Typography>
      </CardContent>
      <CardActions disableSpacing sx={{ justifyContent: 'center' }}>
        <IconButton aria-label="add to favorites">
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
        <Button onClick={handleReadMore} color={'inherit'} size="medium">
          Click to read more
        </Button>
      </CardActions>
    </Card>
  );
}
