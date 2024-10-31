import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Diary } from '../../models/ApiSchema';
import { changeFavoriteState, getFavoriteState } from '../../utils/FavoritesUtils';
import { useEffect, useState } from 'react';

export default function FavoriteButton({ Diary, onFavoriteChanged }: { Diary: Diary; onFavoriteChanged?: () => void }) {
  const [isLiked, setIsLiked] = useState(Boolean);

  useEffect(() => {
    if (getFavoriteState(Diary)) {
      setIsLiked(true);
    } else {
      setIsLiked(false);
    }
  }, [Diary]);

  const handleFavoriteChange = () => {
    changeFavoriteState(Diary);
    setIsLiked((prev) => !prev);
    if (onFavoriteChanged) {
      onFavoriteChanged();
    }
  };

  return (
    <IconButton
      aria-label="add to favorites"
      onClick={(e) => {
        e.preventDefault();
        handleFavoriteChange();
      }}
      className={isLiked ? 'likedButton' : 'normalButton'}
    >
      <FavoriteIcon color={isLiked ? 'error' : 'inherit'} />
    </IconButton>
  );
}
