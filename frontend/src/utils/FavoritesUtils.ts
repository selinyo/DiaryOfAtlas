import { Diary } from '../models/ApiSchema';

//All favorited diaries will be stored with this key
const FAVORITES_KEY = 'favoriteDiaries';

function getFavorites() {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
}

// Checks whether the diary is liked
export function getFavoriteState(diary: Diary): boolean {
    const favorites = getFavorites();
    return favorites.some((fav: string) => fav === diary._id.toString()); 
}

export function changeFavoriteState(diary: Diary) {
    const favorites = getFavorites();
    const diaryExists = favorites.some((fav: string) => fav === diary._id.toString());

    // If the diary has not been liked, it will be pushed to localStorage and change state to "liked".
    // Else, the diary will be removed from localStorage.
    if (!diaryExists) {
        favorites.push(diary._id.toString());
    } else {
        const updatedFavorites = favorites.filter((fav: string) => fav !== diary._id.toString());
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
        return;
    }

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}