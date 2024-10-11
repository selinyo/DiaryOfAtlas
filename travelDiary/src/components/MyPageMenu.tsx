import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

function MyPageMenu() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();

    const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(e.currentTarget);
    };

    function handleMenuClose (url: string) {
        setAnchorEl(null);
        navigate(url);
    };

    return (
        <>
            <section>
                <IconButton onClick={handleMenuOpen}>
                    <MenuIcon />
                </IconButton>
                <Menu
                    id="simple-menu"
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                >
                    <MenuItem onClick={() => handleMenuClose('/myPage')}>My diaries</MenuItem>
                    <MenuItem onClick={() => handleMenuClose('/settings')}>Account settings</MenuItem>
                    <MenuItem onClick={() => handleMenuClose('/')}>Log out</MenuItem>
                </Menu>
            </section>
        </>
    )
};
export default MyPageMenu;