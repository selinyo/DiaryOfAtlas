import { useEffect, useState } from 'react';
import { Country, Diary } from '../models/ApiSchema';
import { Collapse, Container, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import { CheckBox, ExpandLess, ExpandMore } from '@mui/icons-material';

interface FilterDiariesProps {
    countries: Country[];
    continents: Set<string>;
}

const FilterDiaries = () => {
    const example = ["Hei", "hadet", "bra"]
    const [open, setOpen] = useState<{[key: string]: boolean}>({
        countries: false,
        continents: false
    });
    const [checked, setChecked] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setChecked(e.target.checked);
    }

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
                    {example.map((country) => (
                    <ListItem key={country}>
                        <CheckBox checked={checked} onChange={() => handleChange} value={country}/>
                        <p>{country}</p>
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
                    {example.map((cont) => (
                    <ListItem key={cont}>
                        <CheckBox checked={checked} onChange={handleChange} value={cont}/>
                        <ListItemText primary={cont} />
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