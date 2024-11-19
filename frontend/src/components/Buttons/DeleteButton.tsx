import { useMutation } from '@apollo/client';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';
import { DELETE_DIARY } from '../../api/apolloQueries';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { Diary } from '../../models/ApiSchema';
import { useFilterStore } from '../../store/DiariesChangeStore';

export function DeleteButton({ diary }: { diary: Diary }) {
  const [deleteDiary] = useMutation(DELETE_DIARY);
  const {setOffset} = useFilterStore();
  const handleSubmit = async () => {
    try {
      setOffset(0);
      await deleteDiary({
        variables: {
          id: diary._id.toString(),
        },
      });
      if (getFavoriteState(diary)) {
        changeFavoriteState(diary);
      }
    } catch (error) {
      console.error('Failed to delete diary:', error);
    }
  };

  return (
    <IconButton aria-label="delete diary" color="inherit" onClick={handleSubmit}>
      <DeleteIcon color="inherit" />
    </IconButton>
  );
}
