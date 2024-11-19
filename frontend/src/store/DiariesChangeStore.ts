import {create} from "zustand";
import { Diary } from "../models/ApiSchema";

type filterState = {
    diaries: Diary[];
    searchTerm: string | null;
    sorting: string | null;
    country: string | null;
    continent: string | null;
    offset: number | 0;
}

type filterAction = {
    setDiaries: (diaries: Diary[]) => void;
    setSearchTerm: (searchTerm: string) => void;
    setSorting: (sorting: string) => void;
    setCountry: (country: string) => void;
    setContinent: (continent: string) => void;
    setOffset: (offset: any) => void;
}

export const useFilterStore = create<filterState & filterAction>((set) => ({
    diaries: [],
    searchTerm: sessionStorage.getItem("search"),
    sorting: sessionStorage.getItem("sorting"),
    country: "",
    continent: "",
    offset: 0,
    favorites: [],
    setDiaries: (diaries: Diary[]) => set(() => ({ diaries })),
    setSearchTerm: (searchTerm: string) => set(() => ({ searchTerm })),
    setSorting: (sorting: string) => set(() => ({ sorting })),
    setCountry: (country: string) => set(() => ({ country })),
    setContinent: (continent: string) => set(() => ({ continent })),
    setOffset: (offset: number) => set(() => ({ offset })),
}));