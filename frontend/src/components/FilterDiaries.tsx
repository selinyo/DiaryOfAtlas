import { useEffect, useState } from 'react';
import { Country, Diary } from '../models/ApiSchema';
import { Collapse, Container, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';

interface FilterDiariesProps {
    countries: Country[];
    continents: string[];
}

const FilterDiaries = () => {
    const ExampleArray: Array<String> = ["Angola", "Algerie", "Botwsana"];
    const [open, setOpen] = useState<{[key: string]: boolean}>({
        countries: false,
        continents: false
    });

    const handleClick = (section: string) => {
        setOpen((prevOpen) => ({
            ...prevOpen,
            [section]: !prevOpen[section]
        }));
    };
   //const [filtered, setFiltered] = useState<Diary[]>([]);


    return (
        <>
        <Container>
        <Typography>
            Filters
        </Typography>
        <List>
            <ListItemButton key={"countries"} onClick={() => handleClick("countries")}>
                <ListItemText primary="Countries" />
                {open.countries ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open.countries} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {ExampleArray.map((country) => (
                    <ListItem button key={country}>
                        <ListItemText primary={country} />
                    </ListItem>
                ))}
                </List>
            </Collapse>
            <ListItemButton key={"continents"} onClick={() => handleClick("continents")}>
                <ListItemText primary="Continents" />
                {open.continents ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open.continents} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {ExampleArray.map((country) => (
                    <ListItem button key={country}>
                        <ListItemText primary={country} />
                    </ListItem>
                ))}
                </List>
            </Collapse>
            
        </List>
        </Container>
        </>
    )

}
export default FilterDiaries;