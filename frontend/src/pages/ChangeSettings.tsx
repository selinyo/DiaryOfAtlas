import { useState } from 'react';
import TextField from '@mui/material/TextField';
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

function ChangeSettings() {
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSettingsChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    /*const form = e.currentTarget;
        const formData = new FormData(form);
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;*/

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setOpenDialog(true);
    } catch (error) {
      setError('Changing settings failed. Please try again.');
    }
  };

  return (
    <>
      <Container maxWidth={false} sx={{ bgcolor: 'background.default', width: '100vw', height: '100vh', color: 'text.primary' }}>
        <Box
          component="form"
          onSubmit={handleSettingsChange}
        >
          <h2 color='text.primary'>Account details</h2>
          <TextField label="E-mail" variant="outlined" name="email" type="email" fullWidth sx={{ marginBottom: 2 }}/>
          <TextField label="Username" variant="outlined" name="username" fullWidth sx={{ marginBottom: 2 }}/>
          <TextField label="Password" type="password" variant="outlined" name="password" fullWidth sx={{ marginBottom: 2 }}/>
          <Button type="submit">Save changes</Button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </Box>
        <Dialog open={openDialog} onClose={handleCloseDialog}>
          <DialogTitle>Success</DialogTitle>
          <DialogContent>
            <DialogContentText>Changes saved successfully!</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} color="primary">
              OK
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}
export default ChangeSettings;
