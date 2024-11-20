import { Container } from '@mui/material';
import CreatePageContents from '../hooks/CreatePageContents';

export default function CreatePage() {
  return (
    <Container
      className={'scrollArea'}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '90vh',
        margin: '0 auto',
        overflowY: 'auto',
        padding: '30px',
        bgcolor: 'background.default',
      }}
    >
      <CreatePageContents />
    </Container>
  );
}
