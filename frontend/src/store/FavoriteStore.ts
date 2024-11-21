import { create } from 'zustand';
import { Diary } from '../models/ApiSchema';

type filterState = {
  favorites: Diary[];
  offset: number | 0;
};

type filterAction = {
  setFavorites: (favorites: Diary[]) => void;
  setOffset: (offset: number) => void;
};

export const useFavoriteStore = create<filterState & filterAction>((set) => ({
  favorites: [],
  offset: 0,
  setFavorites: (favorites: Diary[]) => set(() => ({ favorites })),
  setOffset: (offset: number) => set(() => ({ offset })),
}));
