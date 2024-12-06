import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import { useFilterStore } from '../../store/DiariesChangeStore';

/**
 * ResetFilterButton Component
 * A React component that will allow users to remove filters used, to return 
 * the display of diaries to default state.
 * 
 * @returns {JSX.element} A MaterialUI button that will remove filter criterias and set the display
 * of diaries to default order.
 */

export default function ResetFilterButton () {
    // Gets global states from Zustand store
    const { setCountry, setContinent, setOffset } = useFilterStore();

    // Removes filter criterias
    const handleReset = () => {
        setCountry('');
        setContinent('');
        setOffset(0);
        localStorage.setItem("country", "");
        localStorage.setItem("continent", "");
    }
    
    return (
        <Button sx={{ color: 'primary.contrastText', '&:hover': {bgcolor: 'primary.dark'} }} onClick={handleReset} aria-label={'Remove filters'}>
            <Typography>
                Remove filters
            </Typography>
        </Button>
    )
}