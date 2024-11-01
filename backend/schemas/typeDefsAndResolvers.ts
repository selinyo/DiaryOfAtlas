import { gql } from 'graphql-tag';
import CountryModel from '../models/countryModel';
import DiaryModel from '../models/diaryModel';
import { Types } from 'mongoose';
import { ObjectId } from 'mongodb';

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
  ##type DiaryConnection {
  #    edges: [DiaryEdge!]!
  #    pageInfo: PageInfo!
  #    totalCount: Int!
  #}
  #type DiaryEdge {
  #    cursor: String!
  #    node: Diary!
  #}
  #type PageInfo {
  #    hasNextPage: Boolean!
  #    hasPreviousPage: Boolean!
  #    startCursor: String
  #    endCursor: String
  #}
  type Query {
    getCountries: [Country]
    getDiaries: [Diary]
    getDiariesCursor(limit: Int, offset: Int): [Diary]
    getDiariesSearch(title: String): [Diary]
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
    getDiariesCursor: async (_, { limit = 10, offset = 0 }) => {
      return await DiaryModel.find().skip(offset).limit(limit);
    },
    getDiaries: async () => {
      return await DiaryModel.find();
    },
    getDiariesSearch: async (_, { title }) => {
      try {
        if (title) {
          return await DiaryModel.find({ title: new RegExp(title, 'i') });
        }
        return await DiaryModel.find();
      } catch (error) {
        throw new Error('Error fetching diaries');
      }
    },
  },

  Mutation: {
    addDiary: async (parent, args) => {
      try {
        const diary = new DiaryModel({
          title: args.title,
          country: args.country,
          continent: args.continent,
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
