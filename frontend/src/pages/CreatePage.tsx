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
            height: '100%',
            padding: '30px',
            
          }}
        >
          <CreatePageContents />
        </Container>
      ) : (
        <Container
          maxWidth={false}
          className={'scrollArea'}
          sx={{
            height: '100%',
          }}
        >
          <CreatePageContents />
        </Container>
      )}
    </>
  );
}
