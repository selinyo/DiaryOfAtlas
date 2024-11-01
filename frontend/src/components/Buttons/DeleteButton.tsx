import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';

export function DeleteButton(){
    return(
        <IconButton aria-label="delete diary" color="error">
          <DeleteIcon color='inherit' />
        </IconButton>
    )
}