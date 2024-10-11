import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import './form.css';

function RegisterPage () {
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const navigate = useNavigate();

    const handleCloseDialog = () => {
        setOpenDialog(false);
        navigate('/Logout');
    };

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        if (!username || !password || !email) {
            setError('All fields are required!');
            return;
        }
        
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            setOpenDialog(true);
        } catch (error) {
            setError('Registration failed. Please try again.');
        }
    }
    
    return (
        <main>
            <h2>Register now!</h2>
            <Box component="form" onSubmit={handleRegister}>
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
                <Button id="loginOrRegister" type="submit">Register</Button>
                <Button id="goBackBtn" onClick={() => navigate('/LoginPage')}>Go back</Button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </Box>
            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>Success</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Account created successfully!
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="primary">OK</Button>
                </DialogActions>
            </Dialog>
        </main>
    )
};
export default RegisterPage;