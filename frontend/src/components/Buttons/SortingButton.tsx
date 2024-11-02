import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Box, Collapse, List, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";
import { useState } from "react";

interface SortingButtonProps {
    onClick: (criteria: string) => void;
}

const SortingButton: React.FC<SortingButtonProps> = ({onClick}) => {
    const [open, setOpen] = useState(false);

    const handleMenu = () => {
        setOpen(!open);
    }

    return (
        <Box sx={{color: 'primary.contrastText'}}>
            <List>
                <ListItemButton onClick={handleMenu}>
                    <ListItemText primary="Sort by"/>
                    {open ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
            </List>
            <Collapse in={open} timeout="auto" unmountOnExit>
                <List>
                    <ListItem disablePadding>
                        <ListItemButton onClick={() => onClick("createdAt:Descending")}>
                            <ListItemText primary="Newest diaries" />
                        </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                    <ListItemButton onClick={() => onClick("createdAt:Ascending")}>
                            <ListItemText primary="Oldest diaries" />
                        </ListItemButton>
                    </ListItem>
                    <ListItem>
                        <ListItemButton onClick={() => onClick("")}>
                            <ListItemText primary="Remove sorting"/>
                        </ListItemButton>
                    </ListItem>
                </List>
            </Collapse>   
        </Box>
    )
}
export default SortingButton