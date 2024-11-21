import { Container, useMediaQuery } from '@mui/material';
import CreatePageContents from '../hooks/CreatePageContents';

export default function CreatePage() {
  const matches = useMediaQuery('(min-width:600px)');
  return (
    <>
      {matches ? (
        <Container
          maxWidth={false}
          className={'scrollArea'}
          sx={{
          
            padding: '30px',
            bgcolor: 'secondary.dark',
          }}
        >
          <CreatePageContents />
        </Container>
      ) : (
        <Container
          maxWidth={false}
          className={'scrollArea'}
          sx={{
            marginTop: "-3rem",
            bgcolor: 'secondary.dark',
          }}
        >
          <CreatePageContents />
        </Container>
      )}
    </>
  );
}
