import { gql } from 'graphql-tag';
import CountryModel from '../models/countryModel';
import DiaryModel from '../models/diaryModel';

const typeDefs = gql`
  type Country {
    _id: ID!
    Continent: String!
    Country: String!
  }

  type Diary {
    _id: ID
    title: String
    continent: String
    country: String
    username: String
    img: String
    description: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    getCountries: [Country]
    getDiaries: [Diary]
  }

  type Mutation {
    addDiary(
      title: String!
      continent: String
      country: String
      username: String
      img: String!
      description: String
    ): Diary
  }
`;

const resolvers = {
  Query: {
    getCountries: async () => {
      return await CountryModel.find();
    },
    getDiaries: async () => {
      return await DiaryModel.find();
    },
  },

  Mutation: {
    addDiary: async (parent, args) => {
      try {
        const diary = new DiaryModel({
          title: args.title,
          country: args.country,
          continent: args.continent,
          userId: args.userId,
          username: args.username,
          img: args.img,
          description: args.description,
        });
        return await diary.save();
      } catch (error) {
        throw new Error('Failed to add diary: ' + error.message);
      }
    },
  },
};

export { typeDefs, resolvers };
