import { useMutation } from '@apollo/client';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';
import { DELETE_DIARY } from '../../api/apolloQueries';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { Diary } from '../../models/ApiSchema';

export function DeleteButton({ diary }: {diary: Diary}){
    const [deleteDiary] = useMutation(DELETE_DIARY);

    const handleSubmit = async () => {
        try {
          await deleteDiary({
            variables: {
              id: diary._id.toString(),  
            },
          });

        // If the diary to be deleted exists in localStorage, then it will be removed from there as well.
          if(getFavoriteState(diary)){
            changeFavoriteState(diary);
          }
        // reload the window to get the newest collection of diaries.
          window.location.reload()
        } catch (error) {
          console.error("Failed to delete diary:", error);
        }
      };

    return(
        <IconButton aria-label="delete diary" color="inherit" onClick={handleSubmit}>
          <DeleteIcon color='inherit' />
        </IconButton>
    )
}