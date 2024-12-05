import { useNavigate } from "react-router-dom";
import { useUserSettingsStore } from "../../store/UserSettingsStore";
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import { Button, Icon, IconButton } from "@mui/material";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from "react";

export default function LoginButton() {
    const navigate = useNavigate();
    const { isLoggedIn, setIsLoggedIn } = useUserSettingsStore();
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.setItem('isLoggedIn', 'false');
        handleOpen();
        navigate('/');
    }

    const handleOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    }

    return (
        <>
        {isLoggedIn ?
            <IconButton onClick={handleLogout} aria-label={'Log out as admin'}>
                <LogoutIcon />
            </IconButton>
            :
            <IconButton onClick={() => navigate('/LoginPage')} aria-label={'Log in as admin'}>
                <LoginIcon />
            </IconButton>
        }
        <Dialog open={open} onClose={handleClose} aria-modal aria-label={'Signed out as admin.'}>
            <DialogTitle> Logged out </DialogTitle>
            <DialogContentText> You have successfully logged out. </DialogContentText>
            <DialogActions>
                <Button onClick={handleClose}>OK</Button>
            </DialogActions>
        </Dialog>
        </>
    )
}   