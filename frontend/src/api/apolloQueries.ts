import gql from 'graphql-tag';

export const GET_COUNTRIES = gql`
    query GetCountries {
        getCountries {
        _id
        Country
    }
}
`;

