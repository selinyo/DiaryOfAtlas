import { useMutation } from '@apollo/client';
import { ADD_DIARY, DELETE_DIARY, SEARCH_FOR_DIARIES} from '../api/apolloQueries';

export const [createDiary] = useMutation(ADD_DIARY, {
    refetchQueries: [{ query: SEARCH_FOR_DIARIES }], 
    awaitRefetchQueries: true, 
  });
  
export const [deleteDiary] = useMutation(DELETE_DIARY, {
    refetchQueries: [{ query: SEARCH_FOR_DIARIES }],
    awaitRefetchQueries: true,
  });