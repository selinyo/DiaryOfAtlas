import { ADD_DIARY, DELETE_DIARY, SEARCH_FOR_DIARIES} from './apolloQueries.ts';
import { useMutation } from '@apollo/client';

export const [createDiary] = useMutation(ADD_DIARY, {
    refetchQueries: [{ query: SEARCH_FOR_DIARIES }], 
    awaitRefetchQueries: true, 
  });
  
export const [deleteDiary] = useMutation(DELETE_DIARY, {
    refetchQueries: [{ query: SEARCH_FOR_DIARIES }],
    awaitRefetchQueries: true,
  });