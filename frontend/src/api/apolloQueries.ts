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

export const SEARCH_FOR_DIARIES = gql`
  query GetDiariesSearch($term: String, $limit: Int, $offset: Int) {
    getDiariesSearch(term: $term, limit: $limit, offset: $offset) {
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
