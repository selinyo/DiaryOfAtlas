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

  type Comment {
    _id: ID
    userName: String!
    text: String!
    createdAt: Date
    updatedAt: Date
  }

  type Diary {
    _id: ID
    title: String
    continent: String
    country: String
    username: String
    img: String
    description: String
    comments: [Comment]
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
    getComments(diaryID: ID!): [Comment]
    getDiariesCursor(limit: Int, offset: Int): [Diary]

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

    addComment(
      diaryID: ID!
      userName: String!
      text: String!
    ): Diary

    editComment(
      diaryID: ID!
      commentID: ID!
      text: String!
    ): Diary

    deleteComment(
      diaryID: ID!
      commentID: ID!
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
    getComments: async(_, {diaryID}) => {
      const diary = await DiaryModel.findById(diaryID);
      return diary ? diary.comments : [];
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

    addComment: async (_, {diaryID, userName, text}) => {
        const comment = {userName, text};
        return await DiaryModel.findByIdAndUpdate(
          diaryID,
          { $push: {comments: comment}},
          {new: true, runValidators: true}
        );
    },

    editComment: async (_, {diaryID, commentID, text}) => {
      return await DiaryModel.findOneAndUpdate(
        {_id: diaryID, "comments._id": commentID},
        {$set: {"comments.$.text": text}},
        {new: true, runValidators: true}
      );
    },

    deleteComment: async (_, {diaryID, commentID}) => {
      return await DiaryModel.findByIdAndUpdate(
        diaryID,
        {$pull: {comments: {_id: commentID}}},
        {new: true}
      );
    },
  },
};

export { typeDefs, resolvers };
