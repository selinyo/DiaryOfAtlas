import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { Box, Button } from '@mui/material';
import './form.css';

function LoginPage () {
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const username = formData.get('username') as string;
        const password = formData.get('password') as string;

        if (!username || !password ) {
            setError('All fields are required!');
            return;
        }
        
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            navigate('/');
        } catch (error) {
            setError('Registration failed. Please try again.');
        }
    }
    
    return (
        <main>
            <h2>Welcome back! | NOTE: The functionality will be added next iteration :3!</h2>
            <Box component="form" onSubmit={handleLogin}>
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
                <Button id="loginOrRegister" type="submit">Log in</Button>
                <Button id="loginOrRegister" onClick={() => navigate('/RegisterPage')}>No account? Register here!</Button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </Box>
        </main>
    )
};
export default LoginPage;