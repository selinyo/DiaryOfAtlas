import { useUserSettingsStore } from '../../store/UserSettingsStore';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import IconButton from '@mui/material/IconButton';

/**
 * GreenModeButton component
 * A functional component that will toggle "Green mode". When it is on, pictures will be unavailable, and hover effects are
 * reduced. The state will persist after closing the browser/window, because of it being stored in localStorage.
 * 
 * @returns {JSX.element} A MaterialUI button with a leaf icon. When pressed, 
 * the appearance will switch between filled (green mode on), and outlined (green mode off).
 */

export default function GreenModeButton () {
    // Gets global state from Zustand store
    const { greenMode, setGreenMode } = useUserSettingsStore();
    
    const handleGreenMode = () => {
        // Toggle green mode
        setGreenMode(!greenMode);
        // Store the state in LocalStorage
        localStorage.setItem("greenMode", (!greenMode).toString());
    }

    return (
        <IconButton onClick={handleGreenMode} aria-label={greenMode ? 'Green mode on' : 'Green mode off'}>
            {greenMode ? <EnergySavingsLeafIcon /> : <EnergySavingsLeafOutlinedIcon />}
        </IconButton>
    );
}