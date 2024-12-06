import { create } from 'zustand';
import { Diary } from '../models/ApiSchema';

type filterState = {
  /**
   * diaries are used to define which DiaryCard component will be rendered and with what information.
   * @type {Diary[]}
   * */
  diaries: Diary[];
  /**
   * allDiaries are used to keep track of all diaryCards.
   * @type {Diary[]}
   * */
  allDiaries: Diary[];
  /**
   * searchTerm is used to hold the String in the Searchbar.tsx component,
   * and also to use in debounce as a variable later on in a data query.
   * @type {string | null}
   * */
  searchTerm: string | null;

  /**
   * sorting defines the sorting of the data in mongoDB, the query is handled with .sort(), and is filled with the sorting value from the global state.
   * @const
   * */
  sorting: string | null;

  /**
   * country is a variable in the data query SEARCH_FOR_DIARIES as well as a state
   * to hold the value of the currently selected FilterButton.tsx Country
   * @type {string | null}
   * */
  country: string | null;

  /**
   * continent is a variable in the data query SEARCH_FOR_DIARIES as well as a state
   * to hold the value of the currently selected FilterButton.tsx Continent
   * @type {string | null}
   * */
  continent: string | null;

  /**
   * offset is used in conjunction with limit, where limit in the query SEARCH_FOR_DIARIES is the amount of data taken in at time from the whole collection
   * and the offset is your marker of where you are in the whole collection.
   * It is 0 as a standard value, or any other number
   * @type {number | 0}
   * */
  offset: number | 0;
};

/**
 * The `filterAction` defines the setters for global state variables.
 */
type filterAction = {
  /**
   * Sets the list of diaries to be displayed in ExplorePage.tsx
   * @param {Diary[]} diaries
   */
  setDiaries: (diaries: Diary[]) => void;

  /**
   * Sets the list of all Diaries
   * @param {Diary[]} allDiaries
   */
  setAllDiaries: (allDiaries: Diary[]) => void;

  /**
   * Sets the current search string in Searchbar.tsx
   * @param {string} searchTerm
   */
  setSearchTerm: (searchTerm: string) => void;

  /**
   * Sets the sorting for oldest or newest in ExplorePage.tsx and SortingButton
   * @param {string} sorting
   */
  setSorting: (sorting: string) => void;

  /**
   * Sets the current country to filter on, in both ExplorePage.tsx and FilterButton.tsx
   * @param {string} country
   */
  setCountry: (country: string) => void;

  /**
   * Sets the current country to filter on, in both ExplorePage.tsx and FilterButton.tsx
   * @param {string} continent - The continent filter to set.
   */
  setContinent: (continent: string) => void;

  /**
   * Sets the pagination offset, to use for both in query and
   * to push the div further and further down on the ExplorePage.tsx
   * @param {number} offset - The offset value for pagination. q
   */
  setOffset: (offset: number) => void;

    /**
   * Updates a specific diary in the `diaries` array by matching the ID.
   * @param {Diary} updatedDiary - The diary object with updated values.
   */
    updateDiaries: (updatedDiary: Diary) => void;
};

/**
 * Zustand store that allows the project to utilize, set and create global states
 * This allows useStates to render directly from the global sates
 * instead of trickling down from the parents component and downwards.
 * We save and cache data in these states, in order to not refetch data
 * all the time.
 *
 * @export
 * @function
 * */
export const useFilterStore = create<filterState & filterAction>((set) => ({
  diaries: [],
  allDiaries: [],
  searchTerm: sessionStorage.getItem('search'),
  sorting: sessionStorage.getItem('sorting'),
  country: localStorage.getItem('country') || "",
  continent: localStorage.getItem('continent') || "",
  offset: JSON.parse(localStorage.getItem("offset") || "0"),
  favorites: [],
  setDiaries: (diaries: Diary[]) => set(() => ({ diaries })),
  setAllDiaries: (allDiaries: Diary[]) => set(() => ({ allDiaries })),
  setSearchTerm: (searchTerm: string) => set(() => ({ searchTerm })),
  setSorting: (sorting: string) => set(() => ({ sorting })),
  setCountry: (country: string) => set(() => ({ country })),
  setContinent: (continent: string) => set(() => ({ continent })),
  setOffset: (offset: number) => set(() => ({ offset })),
  updateDiaries: (updatedDiary: Diary) =>
    set((state) => {
      console.log("Before update", state.diaries); // Log the current diaries state
  
      const updatedDiaries = state.diaries.map((diary) => {
        if (diary._id === updatedDiary._id) {
          console.log("Updating diary:", diary);
          return { ...diary, ...updatedDiary }; 
        }
        return diary;
      });
  
      console.log("After update", updatedDiaries); // Log the updated diaries state
  
      return { diaries: updatedDiaries }; 
    }),
}));
