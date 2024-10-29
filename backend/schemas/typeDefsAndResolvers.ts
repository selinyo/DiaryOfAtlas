import { gql } from 'graphql-tag';
import CountryModel from '../models/countryModel';

const typeDefs = gql`
  type Country {
    _id: ID!
    Continent: String!
    Country: String!
  }

  type Query {
    getCountries: [Country],
  }
`;

const resolvers = {
  Query: {
    getCountries: async () => {
      return await CountryModel.find();
    },
  },
};

export { typeDefs, resolvers };
