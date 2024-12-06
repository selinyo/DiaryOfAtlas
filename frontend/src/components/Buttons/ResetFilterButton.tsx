import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import { useFilterStore } from '../../store/DiariesChangeStore';

export default function ResetFilterButton () {
    const { setCountry, setContinent, setOffset } = useFilterStore();

    const handleReset = () => {
        setCountry('');
        setContinent('');
        setOffset(0);
    }
    
    return (
        <Button onClick={handleReset} aria-label={'Remove filters'}>
            <Typography>
                Remove filters
            </Typography>
        </Button>
    )
}