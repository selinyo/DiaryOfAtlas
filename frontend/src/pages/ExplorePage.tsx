import ExplorePageContents from '../hooks/ExplorePageContents.tsx';
import { Container, Typography } from '@mui/material';
import Searchbar from '../components/Buttons/Searchbar.tsx';
import FilterButton from '../components/Buttons/FilterButton.tsx';
import SortingButton from '../components/Buttons/SortingButton.tsx';
/**
 * ExplorePage takes components SortingButton,
 * filterButton, Searchbar and ExplorePageContents
 * to fully display the main content page of the site.
 * This is where you can filter, search and load the all the
 * diaries that is in the database, and watch them rendered as
 * DiaryCards.
 *
 * @export
 * @return The Page itself as a container of all affromentioned things.
 * */
export default function ExplorePage() {
  return (
    <Container
      aria-label={'Explore page'}
      maxWidth={false}
      className={'scrollArea'}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        width: '100vw',
        margin: ' auto',
        overflowY: 'auto',
        overflowX: 'hidden',
        padding: '20px',
        bgcolor: 'background.default',
      }}
    >
      <Typography
        variant="h4"
        sx={{ marginBottom: 5, color: 'text.primary', fontSize: 'calc(10px + 2vw)', fontWeight: 'medium' }}
      >
        Explore diaries written by different users:
      </Typography>
      <Container
        sx={{
          '@media (min-width: 600px)': {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Searchbar />
        <SortingButton />
        <FilterButton />
      </Container>
      <ExplorePageContents />
    </Container>
  );
}
