import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Diary } from '../../models/ApiSchema';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { useEffect, useState } from 'react';
import { ADD_LIKE, REMOVE_LIKE, SEARCH_FOR_DIARIES } from '../../api/apolloQueries';
import { useMutation, useQuery } from '@apollo/client';
import { useFilterStore } from '../../store/DiariesChangeStore';
import { useFavoriteStore } from '../../store/FavoriteStore';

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
  const { removeFavorite } = useFavoriteStore();

  // Apollo Client mutations for adding and removing likes
  const [addLike] = useMutation(ADD_LIKE);
  const [removeLike] = useMutation(REMOVE_LIKE);

  const { diaries, setDiaries } = useFilterStore();

  const { data } = useQuery(SEARCH_FOR_DIARIES, {
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    // Sets the initial "liked" state based on the "favorite" state of the diary
    if (getFavoriteState(Diary)) {
      setIsLiked(true);
    } else {
      setIsLiked(false);
    }
  }, [data, Diary]);

  // Manages the state; if the diary is "liked", it will be stored in localStorage.
  // If the diary is un-"liked", it will be removed from localStorage.

  const handleFavoriteChange = async (event: any) => {
    event.stopPropagation();
    setDiaries(
      diaries.map((diary) =>
        diary._id === Diary._id ? { ...diary, likes: isLiked ? diary.likes - 1 : diary.likes + 1 } : diary,
      ),
    );

    try {
      if (isLiked) {
        await removeLike({ variables: { diaryId: Diary._id } });
        removeFavorite(JSON.stringify(Diary._id));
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
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleFavoriteChange(e);
        }
      }}
      onClick={(e) => {
        handleFavoriteChange(e);
      }}
      className={isLiked ? 'likedButton' : 'normalButton'}
    >
      <FavoriteIcon color={isLiked ? 'error' : 'inherit'} />
    </IconButton>
  );
}
