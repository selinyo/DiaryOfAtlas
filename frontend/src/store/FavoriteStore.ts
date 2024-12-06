import { create } from 'zustand';
import { Diary } from '../models/ApiSchema';

type favState = {
  favorites: Diary[]; // Favorite diaries based on the IDs stored in localStorage
};

type favAction = {
  setFavorites: (favorites: Diary[]) => void;
  removeFavorite: (diaryId: string) => void; // Remove a diary from the favorites
};

export const useFavoriteStore = create<favState & favAction>((set, get) => ({
  favorites: [],
  setFavorites: (favorites: Diary[]) => set(() => ({ favorites })),
  // Action to remove a diary from favorites
  removeFavorite: (diaryId: string) => {
    const { favorites } = get();
    const updatedFavorites = favorites.filter((diary) => JSON.stringify(diary._id) !== diaryId); 
    set({ favorites: updatedFavorites }); 

    const favoriteIds = JSON.parse(localStorage.getItem('favoriteDiaries') || '[]');
    const updatedFavoriteIds = favoriteIds.filter((id: string) => id !== diaryId); 
    localStorage.setItem('favoriteDiaries', JSON.stringify(updatedFavoriteIds)); 
  },
}));
