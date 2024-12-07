import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import { Diary } from '../models/ApiSchema.ts';
import { useNavigate } from 'react-router-dom';
import { DeleteButton } from './Buttons/DeleteButton.tsx';
import { UpdateButton } from './Buttons/UpdateButton.tsx';
import FavoriteButton from './Buttons/FavoriteButton.tsx';
import { useUserSettingsStore } from '../store/UserSettingsStore.ts';
import { Box } from '@mui/material';

/**
 * `DiaryCard` component displays a card for a diary, with information as title,
 * country, continent, and an image. You can also add it to your own favorites via
 * the favorite button, but also delete a diary and change it, as well as
 * clicking read more to see the full diary page
 * This component has two different style one for desktop and one for mobile/tablet
 *
 * @component
 * @param {Diary} props.destination  The diary entry that you want to render
 * @param {Function} props.onFavoriteChanged  Function to change favorite state
 * @param {boolean} props.desktop Boolean that uses useMediaQuery() to change the style based on width
 */
export default function DiaryCard({
  destination,
  onFavoriteChanged,
  desktop,
  showDeleteButton = true,
}: {
  destination: Diary;
  onFavoriteChanged?: () => void;
  desktop?: boolean;
  showDeleteButton?: boolean;
}) {
  const navigate = useNavigate();
  const { greenMode } = useUserSettingsStore();

  /**
   * Handles the useNavigate event that
   * redirects to the full diary page.
   * @function
   */
  const handleReadMore = () => {
    console.log(destination.likes);
    navigate('/DiaryPage', { state: { diary: destination } });
  };

  return (
    <>
      {desktop ? (
        <Card
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleReadMore();
            }
          }}
          onClick={handleReadMore}
          className={destination.title}
          tabIndex={0}
          sx={{
            bgcolor: 'secondary.dark',
            padding: 5,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            width: '20rem',
            borderRadius: '10px',

            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            '&:hover': {
              ...(greenMode
                ? { bgcolor: 'primary.dark' }
                : { transform: 'scale(1.05)', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)' }),
            },
          }}
          aria-label={`Card for: ${destination.title}`}
        >
          {/* Desktop version */}
          <CardHeader
            height="30vh"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              color: 'inherit',
              overflow: 'hidden',
            }}
            aria-label={`Title ${destination.title}`}
            titleTypographyProps={{
              fontSize: 'calc(10px + 1vw)',
              color: 'inherit',
              overflow: 'hidden',
            }}
            title={destination.title}
          />{' '}
          {greenMode ? (
            <CardMedia
              component="figure"
              sx={{
                height: '194px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto',
                position: 'relative',
              }}
              aria-label={'Green mode on, picture not visible. Click to see more'}
            >
              <EnergySavingsLeafIcon />
            </CardMedia>
          ) : (
            <CardMedia
              component="img"
              height="194vh"
              image={greenMode ? '' : destination.img!}
              alt={'Picture of the card' + destination.title + ', Click to see more'}
              sx={{ margin: '0 auto', justifyContent: 'center' }}
              aria-label={'Picture of the card' + destination.title + ', Click to see more'}
            />
          )}
          <CardContent>
            <Typography
              variant="body2"
              aria-label={'Made by default user Anonymous'}
              sx={{ color: 'primary.contrastText' }}
            >
              Made by: {destination.username}
            </Typography>
            <Typography
              variant="body2"
              aria-label={`The card is from the continent${destination.continent}`}
              sx={{ color: 'primary.contrastText' }}
            >
              Continent: {destination.continent}
            </Typography>
            <Typography
              variant="body2"
              aria-label={`The card is from the country${destination.country}`}
              sx={{ color: 'primary.contrastText' }}
            >
              Country: {destination.country}
            </Typography>
          </CardContent>
          <CardActions disableSpacing sx={{ justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                Likes: {destination.likes}
              </Typography>
              <FavoriteButton Diary={destination} onFavoriteChanged={onFavoriteChanged} />
            </Box>
            <UpdateButton
              diaryId={JSON.stringify(destination._id)}
              title={destination.title}
              img={destination.img!}
              description={destination.description}
            />
            {showDeleteButton && <DeleteButton diary={destination} />}
          </CardActions>
        </Card>
      ) : (
        <Card
          sx={{
            bgcolor: 'secondary.dark',
            padding: 2,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            width: '70vw',
            borderRadius: '10px',
            transition: 'transform 0.2s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
            },
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleReadMore();
            }
          }}
          onClick={handleReadMore}
        >
          {/* Mobile/Tablet version */}
          <CardHeader
            height="30vh"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              color: 'inherit',
              overflow: 'hidden',
            }}
            aria-label={`Title ${destination.title}`}
            titleTypographyProps={{
              fontSize: 'calc(20px + 2vw)',
              color: 'inherit',
              overflow: 'hidden',
            }}
            title={destination.title}
          />
          {greenMode ? (
            <CardMedia
              component="figure"
              sx={{
                height: '130px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto',
                position: 'relative',
              }}
              aria-label={'Green mode on, picture not visible. Click to see more'}
            >
              <EnergySavingsLeafIcon />
            </CardMedia>
          ) : (
            <CardMedia
              component="img"
              height="130vh"
              image={greenMode ? '' : destination.img!}
              alt={'Picture of the card, ' + destination.title + ', Click to see more'}
              sx={{ margin: '0 auto', justifyContent: 'center' }}
            />
          )}

          <CardContent>
            <Typography
              variant="body2"
              aria-label={'Made by default user Anonymous'}
              sx={{ color: 'primary.contrastText' }}
            >
              Made by: {destination.username}
            </Typography>
            <Typography
              variant="body2"
              aria-label={`The card is from the country${destination.country}`}
              sx={{ color: 'primary.contrastText' }}
            >
              Country: {destination.country}
            </Typography>
          </CardContent>
          <CardActions disableSpacing sx={{ justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                {destination.likes}
              </Typography>
              <FavoriteButton Diary={destination} onFavoriteChanged={onFavoriteChanged} />
            </Box>
            <UpdateButton
              diaryId={JSON.stringify(destination._id)}
              title={destination.title}
              img={destination.img!}
              description={destination.description}
            />
            {showDeleteButton && <DeleteButton diary={destination} />}
          </CardActions>
        </Card>
      )}
    </>
  );
}
