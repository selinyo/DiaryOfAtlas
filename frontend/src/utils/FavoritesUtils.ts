import { Diary } from '../models/ApiSchema';

const FAVORITES_KEY = 'favoriteDiaries';

function getFavorites() {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
}

export function getFavoriteState(diary: Diary): boolean {
    const favorites = getFavorites();
    return favorites.some((fav: Diary) => fav._id === diary._id); 
}

export function changeFavoriteState(diary: Diary) {
    const favorites = getFavorites();
    const diaryExists = favorites.some((fav: Diary) => fav._id === diary._id);

    if (!diaryExists) {
        favorites.push(diary);
    } else {
        const updatedFavorites = favorites.filter((fav: Diary) => fav._id !== diary._id);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
        return;
    }

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}
