import { useState } from 'react';
import TextField from '@mui/material/TextField';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import MyPageMenu from '../components/MyPageMenu';

function ChangeSettings () {
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleSettingsChange = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            setOpenDialog(true);
        } catch (error) {
            setError('Changing settings failed. Please try again.');
        }
    }
    
    return (
        <main>
            <h2>Account details</h2>
            <Box component="form" onSubmit={handleSettingsChange}>
                <TextField 
                    label="E-mail"
                    variant="outlined"
                    name="email"
                    type="email"
                    fullWidth
                />
                <TextField 
                    label="Username"
                    variant="outlined"
                    name="username"
                    fullWidth
                />
                <TextField 
                    label="Password"
                    type="password"
                    variant="outlined"
                    name="password"
                    fullWidth
                />
                <Button type="submit">Save changes</Button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </Box>
            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>Success</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Changes saved successfully!
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="primary">OK</Button>
                </DialogActions>
            </Dialog>
        </main>
    )
};
export default ChangeSettings;