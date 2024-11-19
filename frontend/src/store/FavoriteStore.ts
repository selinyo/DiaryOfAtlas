import {create} from "zustand";
import { Diary } from "../models/ApiSchema";

type filterState = {
    favorites: Diary[];
    //favoriteIds: string[] | null;
}

type filterAction = {
    setFavorites: (favorites: Diary[]) => void;
    //setFavoriteIds: (favoriteIds: string[]) => void
}

export const useFavoriteStore = create<filterState & filterAction>((set) => ({
    favorites: [],
    //favoriteIds: JSON.parse(localStorage.getItem("favorites") || "[]"),
    setFavorites: (favorites: Diary[]) => set(() => ({ favorites })),
    /*setFavoriteIds: () => {
        const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        const favoriteIds = storedFavorites.map((fav: Diary) => fav._id);
        set(() => ({ favoriteIds }));
      },*/
}));