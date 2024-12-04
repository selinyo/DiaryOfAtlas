import { create } from 'zustand';
import { Diary } from '../models/ApiSchema';

type favState = {
  favorites: Diary[];
  offset: number | 0;
};

type favAction = {
  setFavorites: (favorites: Diary[]) => void;
  setOffset: (offset: number) => void;
};

export const useFavoriteStore = create<favState & favAction>((set) => ({
  favorites: [],
  offset: 0,
  setFavorites: (favorites: Diary[]) => set(() => ({ favorites })),
  setOffset: (offset: number) => set(() => ({ offset })),
}));
