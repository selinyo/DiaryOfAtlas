import { useLazyQuery, useQuery } from "@apollo/client";
import { SEARCH_FOR_DIARIES } from "../api/apolloQueries";

export default function FetchAllDiaries() {
    
    const [getDiariesSearch, {loading, data, error}] = useLazyQuery(SEARCH_FOR_DIARIES, {
        fetchPolicy: 'network-only'
    });
    console.log("hei")

    return {
        getDiariesSearch,
        loading,
        data,
        error
    };
}

