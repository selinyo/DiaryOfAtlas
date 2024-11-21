import { gql } from 'graphql-tag';
import CountryModel from '../models/countryModel';
import DiaryModel from '../models/diaryModel';
import mongoose from 'mongoose';
import { parseStringToObject } from './parseStringToObject';
import { ObjectId, Types } from 'mongoose';

/**
 * GraphQL type definitions for the Country, Comment, Diary models, and queries/mutations.
 * Queries are used to get information, while mutations are used for CRUD
 */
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
    createdAt: String
    updatedAt: String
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

  type UpdateDiaryResponse {
    affectedRows: Int
    returning: Diary
  }

  type DeleteDiaryResponse {
    affectedRows: Int
    message: String
  }

  type Query {
    getCountries: [Country]
    getDiariesById(diaryId: [String], offset: Int, limit: Int): [Diary]
    getComments(diaryID: ID!): [Comment]
    getDiariesCursor(limit: Int, offset: Int): [Diary]
    getDiariesSearch(
      term: String
      limit: Int
      offset: Int
      country: String
      continent: String
      sorting: String
    ): [Diary]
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

    updateDiary(_id: ID!, title: String, img: String, description: String): UpdateDiaryResponse

    deleteDiary(_id: ID!): DeleteDiaryResponse

    addComment(diaryID: ID!, userName: String!, text: String!): Diary

    editComment(diaryID: ID!, commentID: ID!, text: String!): Diary

    deleteComment(diaryID: ID!, commentID: ID!): Diary
  }
`;

/**
 * Interface for building query filters in getDiariesSearch.
 */
interface QueryFilter {
  continent?: RegExp;
  country?: RegExp;
  $or?: Array<{ [key: string]: RegExp }>;
}

/**
 * Resolvers for handling GraphQL queries and mutations.
 */
const resolvers = {
  Query: {
    /**
     * Retrieves a list of all the possible countries from the database.
     * @returns {Promise<Array<CountryModel>>} List of countries.
     */
    getCountries: async () => {
      return await CountryModel.find();
    },

    /**
     * Retrieves a paginated list of diaries.
     * @param {Object} _ - Parent resolver object (not in use).
     * @param {Object} args - Arguments passed to the query.
     * @param {number} args.limit - Number of diaries to fetch at once.
     * @param {number} args.offset - Number of diaries to jump over.
     * @returns {Promise<Array<DiaryModel>>} List with diaries.
     */
    getDiariesCursor: async (_, { limit = 4, offset = 0 }) => {
      return await DiaryModel.find().skip(offset).limit(limit);
    },

    /**
     * Retrieves diaries by their IDs.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments passed to the query.
     * @param {string[]} args.diaryId - Array of diary IDs.
     * @returns {Promise<Array<DiaryModel>>} List of diaries.
     */
    getDiariesById: async (_, { diaryId, offset, limit }) => {
      const arr: string[] = diaryId;
      const objectIdArray = arr.map((id) => new mongoose.Types.ObjectId(id));
      if (!diaryId || diaryId.length < 0) {
        return await DiaryModel.find();
      }

      return await DiaryModel.find({ _id: { $in: objectIdArray } }).skip(offset || 0).limit(limit || 10);

    },

    /**
     * Retrieves comments for a specific diary by its ID.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments passed to the query.
     * @param {string} args.diaryID - ID of the diary.
     * @returns {Promise<Array<Comment>>} List of comments.
     */
    getComments: async (_, { diaryID }) => {
      const diary = await DiaryModel.findById(diaryID);
      return diary ? diary.comments : [];
    },

    /**
     * Searches diaries based on various filters and sorting.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments for the search query.
     * @returns {Promise<Array<DiaryModel>>} Filtered and sorted list of diaries.
     */
    getDiariesSearch: async (_, { term, limit, offset, country, continent, sorting }) => {
      try {
        const query: QueryFilter = {};

        if (continent) {
          query.continent = new RegExp(`^${continent}$`, 'i');
        }

        if (country) {
          query.country = new RegExp(`^${country}$`, 'i');
        }

        if (term) {
          query.$or = [
            { title: new RegExp(term, 'i') },
            { country: new RegExp(term, 'i') },
            { continent: new RegExp(term, 'i') },
          ];
        }

        const sortedObject = sorting ? parseStringToObject(sorting) : { createdAt: -1 };

        return await DiaryModel.find(query).sort(sortedObject).skip(offset || 0).limit(limit || 10);
      } catch (error) {
        throw new Error('Error fetching diaries');
      }
    },
  },

  Mutation: {
    /**
     * Adds a new diary entry to the database.
     * @param {Object} parent - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<DiaryModel>} The newly created diary.
     */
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

    /**
     * Adds a comment to a diary.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<DiaryModel>} The updated diary with the new comment.
     */
    addComment: async (_, { diaryID, userName, text }) => {
      const comment = { userName, text };
      return await DiaryModel.findByIdAndUpdate(
        diaryID,
        { $push: { comments: comment } },
        { new: true, runValidators: true }
      );
    },

    /**
     * Edits an existing comment in a diary.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<DiaryModel>} The updated diary with the edited comment.
     */
    editComment: async (_, { diaryID, commentID, text }) => {
      return await DiaryModel.findOneAndUpdate(
        { _id: diaryID, 'comments._id': commentID },
        { $set: { 'comments.$.text': text } },
        { new: true, runValidators: true }
      );
    },

    /**
     * Deletes a comment from a diary.
     * @param {Object} _ - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<DiaryModel>} The updated diary after comment deletion.
     */
    deleteComment: async (_, { diaryID, commentID }) => {
      return await DiaryModel.findByIdAndUpdate(diaryID, { $pull: { comments: { _id: commentID } } }, { new: true });
    },

    /**
     * Updates a diary entry.
     * @param {Object} parent - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<Object>} Response containing affected rows and updated diary.
     */
    updateDiary: async (parent, { _id, title, img, description }) => {
      try {
        if (!mongoose.isValidObjectId(_id)) {
          throw new Error('Invalid ID format');
        }

        const updateFields: {
          title?: string;
          img?: string;
          description?: string;
        } = {};

        if (title) updateFields.title = title;
        if (img) updateFields.img = img;
        if (description) updateFields.description = description;

        const updatedDiary = await DiaryModel.findByIdAndUpdate(_id, { $set: updateFields }, { new: true });

        if (!updatedDiary) {
          return { affectedRows: 0, returning: null };
        }

        return { affectedRows: 1, returning: updatedDiary };
      } catch (error) {
        console.error('Error updating the diary:', error);
        throw new Error('Failed to update diary entry, please try again');
      }
    },

    /**
     * Deletes a diary entry by its ID.
     * @param {Object} parent - Parent resolver object (unused).
     * @param {Object} args - Arguments for the mutation.
     * @returns {Promise<Object>} Response containing affected rows and a message.
     */
    deleteDiary: async (parent, { _id }) => {
      try {
        if (!mongoose.isValidObjectId(_id)) {
          throw new Error('Invalid ID format');
        }

        const deletedDiary = await DiaryModel.findByIdAndDelete(_id);

        if (!deletedDiary) {
          return { affectedRows: 0, message: 'Diary was not found' };
        }

        return { affectedRows: 1, message: 'Diary deleted successfully!!!' };
      } catch (error) {
        console.error('Error deleting the diary:', error);
        throw new Error('Failed to delete diary entry, please try again');
      }
    },
  },
};

export { typeDefs, resolvers };
