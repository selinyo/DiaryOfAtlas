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
