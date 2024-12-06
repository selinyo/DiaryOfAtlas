import { Box, Container, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useUserSettingsStore } from '../store/UserSettingsStore';

//Loginpage and just login ad admin works
export default function LoginPage() {
    const navigate = useNavigate();
    const { setIsLoggedIn } = useUserSettingsStore();

    const handleLogin = () => {
        setIsLoggedIn(true);
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/ExplorePage');
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                backgroundColor: 'primary.dark',
                color: 'primary.contrastText',
                textAlign: 'center',
            }}
        >
            <Container
                sx={{
                    backgroundColor: 'primary.light',
                    padding: 4,
                    borderRadius: 3,
                    boxShadow: 3,
                    maxWidth: '400px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 3,
                }}
            >
                <Typography
                    variant="h4"
                    component="h1"
                    sx={{ fontWeight: 'bold', marginBottom: 2 }}
                >
                    Start Exploring Now!
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ marginBottom: 4 }}
                >
                    Log in as an admin to access exclusive features and explore the app.
                </Typography>
                <Button
                    onClick={handleLogin}
                    variant="contained"
                    color="primary"
                    sx={{
                        paddingX: 5,
                        paddingY: 1.5,
                        fontSize: '1.2rem',
                        textTransform: 'none',
                        borderRadius: 5,
                        '&:hover': {
                            backgroundColor: 'primary.dark',
                            transform: 'scale(1.05)',
                            transition: 'transform 0.2s ease-in-out',
                        },
                    }}
                    aria-label={'Log in as admin.'}
                >
                    Log in as Admin
                </Button>
            </Container>
        </Box>
    );
}
