import gql from 'graphql-tag';

export const GET_COUNTRIES = gql`
    query GetCountries {
        getCountries {
            _id
            Country
            Continent
        }
    }
`;

export const GET_COMMENTS = gql`
    query GetComments($diaryID: ID!) {
        getComments(diaryID: $diaryID) {
            _id
            userName
            text
            createdAt
            updatedAt
        }
    }
`;

export const GET_DIARIES_BY_ID = gql`
    query GetDiariesById($diaryId: [String], $limit: Int, $offset: Int) {
        getDiariesById(diaryId: $diaryId, limit: $limit, offset: $offset) {
            _id
            title
            continent
            country
            username
            img
            description
            createdAt
            updatedAt
        }
    }
`;

export const ADD_DIARY = gql`
    mutation AddDiary(
        $title: String!
        $continent: String!
        $country: String!
        $username: String!
        $img: String!
        $description: String!
    ) {
        addDiary(
            title: $title
            continent: $continent
            country: $country
            username: $username
            img: $img
            description: $description
        ) {
            _id
            continent
            country
            description
            img
            title
            username
        }
    }
`;

export const SEARCH_FOR_DIARIES = gql`
    query GetDiariesSearch(
        $term: String
        $limit: Int
        $offset: Int
        $sorting: String
        $country: String
        $continent: String
    ) {
        getDiariesSearch(
            term: $term
            limit: $limit
            offset: $offset
            sorting: $sorting
            country: $country
            continent: $continent
        ) {
            result{
                _id
                continent
                country
                createdAt
                description
                img
                title
                updatedAt
                username
            }
            max
            
        }
    }
`;

export const UPDATE_DIARY = gql`
    mutation UpdateDiary($id: ID!, $title: String, $img: String, $description: String) {
        updateDiary(_id: $id, title: $title, img: $img, description: $description) {
            affectedRows
            returning {
                _id
                continent
                country
                createdAt
                description
                img
                title
                updatedAt
                username
            }
        }
    }
`;

export const DELETE_DIARY = gql`
    mutation DeleteDiary($id: ID!) {
        deleteDiary(_id: $id) {
            affectedRows
            message
        }
    }
`;

export const ADD_COMMENT = gql`
    mutation AddComment($diaryID: ID!, $userName: String!, $text: String!) {
        addComment(diaryID: $diaryID, userName: $userName, text: $text) {
            _id
            comments {
                _id
                userName
                text
            }
        }
    }
`;

export const EDIT_COMMENT = gql`
    mutation EditComment($diaryID: ID!, $commentID: ID!, $text: String!) {
        editComment(diaryId: $diaryID, commentID: $commentID, text: $text) {
            _id
            comments {
                _id
                name
                text
            }
        }
    }
`;

export const DELETE_COMMENT = gql`
    mutation DeleteComment($diaryID: ID!, $commentID: ID!) {
        deleteComment(diaryID: $diaryID, commentID: $commentID) {
            _id
            comments {
                _id
                name
                text
            }
        }
    }
`;
