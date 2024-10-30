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
export const GET_DIARIES_CURSOR = gql`
    query GetDiariesCursor($limit: Int, $offset: Int) {
        getDiariesCursor(limit: $limit, offset: $offset) {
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

export const GET_DIARIES = gql`
    query GetDiaries {
        getDiaries {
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
