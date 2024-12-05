import { Box, Container } from '@mui/material';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useUserSettingsStore } from '../store/UserSettingsStore';
import LoginButton from '../components/Buttons/LoginButton';

export default function LoginPage() {
    const navigate = useNavigate();
    const { setIsLoggedIn } = useUserSettingsStore();

    const handleLogin = () => {
        setIsLoggedIn(true);
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/ExplorePage');
    }

    return (
        <>
            <h1>Start exploring now!</h1>
            <Button onClick={handleLogin} aria-label={'Log in as admin.'}>Log in as admin</Button>
        </> 
    )
}