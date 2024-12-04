import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Diary } from '../../models/ApiSchema';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { useEffect, useState } from 'react';
import { ADD_LIKE, REMOVE_LIKE } from '../../api/apolloQueries';
import { useMutation } from '@apollo/client';

/**
 * FavoriteButton Component
 *
 * A functional component that renders a button to toggle the "favorite" state of a diary.
 * The component handles updating the state both visually (button styling and icon color) and logically (via utility functions).
 * The button interacts with LocalStorage to persist the "favorite" state for diaries.
 * The returned component is a heart icon, filled in red if liked, empty if not.
 *
 * @component
 * @param {Diary} props.diary - The diary whose "favorited" state will be modified
 * @param {onFavoriteChanged} props.onFavoriteChanged - Causes the parent component to react whenever the favorite state changes.
 * @returns {JSX.Element} A MaterialUI button with a heart icon that toggles the "favorite" state of the diary when clicked.
 */

export default function FavoriteButton({ Diary, onFavoriteChanged }: { Diary: Diary; onFavoriteChanged?: () => void }) {
  const [isLiked, setIsLiked] = useState(Boolean);
  
// Apollo Client mutations for adding and removing likes
  const [addLike] = useMutation(ADD_LIKE);
  const [removeLike] = useMutation(REMOVE_LIKE);

  useEffect(() => {
    // Sets the initial "liked" state based on the "favorite" state of the diary
    if (getFavoriteState(Diary)) {
      setIsLiked(true);
    } else {
      setIsLiked(false);
    }
  }, [Diary]);

  // Manages the state; if the diary is "liked", it will be stored in localStorage.
  // If the diary is un-"liked", it will be removed from localStorage.
  const handleFavoriteChange = async () => {
    try {
      if (isLiked) {
        await removeLike({ variables: { diaryId: Diary._id } })
      } else {
        await addLike({ variables: { diaryId: Diary._id } });
      }

      // Toggle local favorite state and update UI
      changeFavoriteState(Diary);
      setIsLiked((prev) => !prev);

      if (onFavoriteChanged) {
        onFavoriteChanged();
      }
    } catch (error) {
      console.error('Failed to update favorite state:', error);
    }
  };
  return (
    <IconButton
      aria-label="add to favorites"
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter' || e.key === ' ') {
          handleFavoriteChange();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleFavoriteChange();
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleFavoriteChange();
      }}
      className={isLiked ? 'likedButton' : 'normalButton'}
    >
      <FavoriteIcon color={isLiked ? 'error' : 'inherit'} />
    </IconButton>
  );
}
