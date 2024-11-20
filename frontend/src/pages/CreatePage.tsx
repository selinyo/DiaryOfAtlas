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
            backgroundImage: `url('https://img.freepik.com/premium-vector/airplane-flights-pattern-plane-travel-avia-traveling-routes-aviation-seamless_102902-748.jpg')`,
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
            backgroundImage: `url('https://img.freepik.com/premium-vector/airplane-flights-pattern-plane-travel-avia-traveling-routes-aviation-seamless_102902-748.jpg')`,
          }}
        >
          <CreatePageContents />
        </Container>
      )}
    </>
  );
}
