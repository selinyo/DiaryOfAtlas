import {create} from "zustand";
import { Diary } from "../models/ApiSchema";

type filterState = {
    favorites: Diary[];
    //favoriteIds: string[] | null;
    offset: number | 0;
}

type filterAction = {
    setFavorites: (favorites: Diary[]) => void;
    //setFavoriteIds: (favoriteIds: string[]) => void
    setOffset: (offset: number) => void;
}

export const useFavoriteStore = create<filterState & filterAction>((set) => ({
    favorites: [],
    //favoriteIds: JSON.parse(localStorage.getItem("favorites") || "[]"),
    offset: 0,
    setFavorites: (favorites: Diary[]) => set(() => ({ favorites })),
    /*setFavoriteIds: () => {
        const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        const favoriteIds = storedFavorites.map((fav: Diary) => fav._id);
        set(() => ({ favoriteIds }));
      },*/
    setOffset: (offset: number) => set(() => ({ offset })),
}));