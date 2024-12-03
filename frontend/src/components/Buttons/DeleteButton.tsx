import { useMutation } from '@apollo/client';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';
import { DELETE_DIARY} from '../../api/apolloQueries';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { Diary } from '../../models/ApiSchema';
import { useFilterStore } from '../../store/DiariesChangeStore';

/**
 * DeleteButton Component
 * A functional component that renders a delete button, allowing users to delete a specific diary.
 * Apollo's "useMutation" is used to execute a GraphQL mutation for deleting the diary.
 * Deleting the diary will cause it to be removed from the application's UI, as well as from the database.
 * The pagination offset is reset to 0 after deletion, to refresh the list of diaries.
 * If the deletion fails, the error is logged to the console with the error message.
 *
 * @component
 * @param {Diary} props.diary - The diary object to be deleted.
 * @returns {JSX.Element} A button with a MaterialUI delete icon that triggers the deletion of the specified diary when clicked.
 */
export function DeleteButton({ diary }: { diary: Diary }) {
  const { diaries, setDiaries, setMaxLimit, setOffset} = useFilterStore();
  
  const [deleteDiary] = useMutation(DELETE_DIARY, {
    onCompleted: () => {
      setDiaries(diaries.filter((d) => d._id !== diary._id));
      setMaxLimit(diaries.length);
      setOffset(0);
    },
    onError: (error: unknown) => {
      console.error('Error deleting diary:', error);
    },
  });
  // Gets the state from the global state management for filtering.


  const handleSubmit = async () => {
    try {
   
      // Execute the DELETE_DIARY mutation with the diary ID
      await deleteDiary({
        variables: {
          id: diary._id.toString(),
        },
      });
      if (getFavoriteState(diary)) {
        // Update favorited state if the diary has been favorited
        changeFavoriteState(diary);
      }
    } catch (error) {
      // Log errors to the console
      console.error('Failed to delete diary:', error);
    }
  };

  return (
    <IconButton
      aria-label="Delete current Diary"
      color="inherit"
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter' || e.key === ' ') {
          handleSubmit();
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleSubmit();
      }}
    >
      <DeleteIcon color="inherit" />
    </IconButton>
  );
}
