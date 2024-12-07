import { Box, Container, Typography } from '@mui/material';
import { Diary } from '../models/ApiSchema.ts';
import CommentSection from './CommentSection.tsx';

/**
 * TravelDiaryInfo Component
 *
 * A functional component that renders the details of a DiaryCard.tsx.
 * Users can read the contents of the diary entry, and interact with it via the comment section.
 *
 * @component
 * @param {Diary} props.diary - The diary whose details will be displayed.
 * @returns {JSX.Element} - A React page containing the actual details of the diary entry, and a comment section.
 */

export default function TravelDiaryInfo({ diary }: { diary: Diary }) {
  // Initialize the creation and update dates of the diary, then assign them the diary's dates.
  const createdAt = new Date(0);
  const updatedAt = new Date(0);
  createdAt.setUTCMilliseconds(diary.createdAt! as number);
  updatedAt.setUTCMilliseconds(diary.updatedAt! as number);

  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{
        padding: 0,
        minHeight: '100vh',
        bgcolor: 'background.default',
        overflowX: 'hidden',
      }}
    >
      <Box aria-label="Diary information" sx={{ padding: 0, width: '100vw', textAlign: 'center', overflowX: 'hidden' }}>
        <Box
          tabIndex={0}
          aria-label={'Image of the destination'}
          component="img"
          src={diary.img!}
          alt={diary.title}
          sx={{
            width: '100vw',
            height: { xs: '40vh', sm: '50vh', md: '60vh' },
            objectFit: 'cover',
          }}
        />
        <Box
          tabIndex={0}
          sx={{ color: 'text.primary', padding: { xs: 4, sm: 6 }, maxWidth: '800px', margin: '0 auto' }}
        >
          <Typography tabIndex={0} variant="h4" aria-label={'Diary title'} sx={{ marginTop: 2 }}>
            {diary.title}
          </Typography>
          <Typography tabIndex={0} variant="h5" aria-label={'Author of the diary'} sx={{ marginY: 1 }}>
            Written by: {diary.username}
          </Typography>
          <Typography
            tabIndex={0}
            variant="body1"
            aria-label={'Date the diary was created'}
            sx={{ color: 'text.primary', marginBottom: 2 }}
          >
            Time the diary was created: {createdAt.toDateString()}
          </Typography>
          <Typography
            tabIndex={0}
            variant="body1"
            aria-label={'Date the diary was last updated'}
            sx={{ color: 'text.primary', marginBottom: 2 }}
          >
            Time the diary was updated: {updatedAt.toDateString()}
          </Typography>
          <br />
          <Typography
            tabIndex={0}
            variant="body2"
            aria-label={'Diary descriptions'}
            sx={{ textAlign: 'justify', marginTop: 2 }}
          >
            {diary.description}
          </Typography>
        </Box>
      </Box>
      <CommentSection diaryID={diary._id} />
    </Container>
  );
}
