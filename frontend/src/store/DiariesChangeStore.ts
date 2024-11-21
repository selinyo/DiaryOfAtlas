import {create} from "zustand";
import { Diary } from "../models/ApiSchema";

type filterState = {
    /**
     * diaries are used to define which DiaryCard component will be rendered and with what information.
     * @const
     * */
    diaries: Diary[];
    /**
     * searchTerm is used to hold the String in the Searchbar.tsx component,
     * and also to use in debounce as a variable later on in a data query.
     * @const
     * */
    searchTerm: string | null;
    /**
     * sorting defines the sorting of the data in mongoDB, the query is handled with .sort(), and is filled with the sorting value from the global state.
     * @const
     * */
    sorting: string | null;
    /**
     * country is a variable in the data query SEARCH_FOR_DIARIES as well as a state
     * to hold the value of the currently selected filterButton.tsx Country
     * @const
     * */
    country: string | null;
    /**
     * continent is a variable in the data query SEARCH_FOR_DIARIES as well as a state
     * to hold the value of the currently selected filterButton.tsx Continent
     * @const
     * */
    continent: string | null;
    /**
     * offset is used in conjunction with limit, where limit in the query SEARCH_FOR_DIARIES is the amount of data taken in at time from the whole collection
     * and the offset is your marker of where you are in the whole collection.
     * It is 0 as a standard value, or any other number
     * @const
     * */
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