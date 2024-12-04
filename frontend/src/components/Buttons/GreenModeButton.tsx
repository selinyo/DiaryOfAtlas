import { useFilterStore } from '../../store/DiariesChangeStore';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import IconButton from '@mui/material/IconButton';

export default function GreenModeButton () {
    const { greenMode, setGreenMode } = useFilterStore();
    
    const handleGreenMode = () => {
        setGreenMode(!greenMode);
        localStorage.setItem("greenMode", (!greenMode).toString());
    }

    return (
        <IconButton onClick={handleGreenMode}>
            {greenMode ? <EnergySavingsLeafIcon /> : <EnergySavingsLeafOutlinedIcon />}
        </IconButton>
    );
}