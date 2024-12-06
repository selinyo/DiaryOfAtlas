import { useNavigate } from "react-router-dom";
import { useUserSettingsStore } from "../../store/UserSettingsStore";
// @ts-expect-error Icon is found despite warning
import LoginIcon from '@mui/icons-material/Login';
// @ts-expect-error Icon is found despite warning
import LogoutIcon from '@mui/icons-material/Logout';
import { Button, IconButton } from "@mui/material";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from "react";

/**
 * LoginButton compoonent
 * 
 * A React component that will allow users to log in as admin.
 * When logged in, users have access to the application's functionalities.
 * 
 * @returns {JSX.element} A MaterialUI button with a "Log in"/"Log out"-icon.
 */

export default function LoginButton() {
    const navigate = useNavigate();
    // Get global states from Zustand store
    const { isLoggedIn, setIsLoggedIn } = useUserSettingsStore();
    // Toggle dialog visibility
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        // Toggle logout
        setIsLoggedIn(false);
        localStorage.setItem('isLoggedIn', 'false');
        handleOpen();
        navigate('/');
    }

    // Handle the visibility of the Dialog modal
    const handleOpen = () => {
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
    }

    return (
        <>
        {isLoggedIn ?
            <IconButton sx={{mr: 2}} onClick={handleLogout} aria-label={'Log out as admin'}>
                <LogoutIcon />
            </IconButton>
            :
            <IconButton sx={{mr: 2}} onClick={() => navigate('/LoginPage')} aria-label={'Log in as admin'}>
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