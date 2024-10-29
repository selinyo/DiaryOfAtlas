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
    $userId: ID
  ) {
    addDiary(
      title: $title
      continent: $continent
      country: $country
      username: $username
      img: $img
      description: $description
      userId: $userId
    ) {
      _id
      continent
      country
      description
      img
      title
      userId
      username
    }
  }
`;
