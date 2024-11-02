import { gql } from 'graphql-tag';
import CountryModel from '../models/countryModel';
import DiaryModel from '../models/diaryModel';
import mongoose, { Types } from 'mongoose';
import { parseStringToObject } from './parseStringToObject';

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
    getDiaries: [Diary]
    getComments(diaryID: ID!): [Comment]
    getDiariesCursor(limit: Int, offset: Int): [Diary]
    getDiariesSearch(term: String,limit: Int, offset: Int, selectedContinent: String, selectedCountry: String, sorting: String): [Diary]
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

    updateDiary(
      _id: ID!
      title: String
      img: String
      description: String
    ): UpdateDiaryResponse

    deleteDiary(_id: ID!): DeleteDiaryResponse 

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
    getDiariesCursor: async (_, { limit = 4, offset = 0 }) => {
      return await DiaryModel.find().skip(offset).limit(limit);
    },
    getDiaries: async () => {
      return await DiaryModel.find();
    },
    getComments: async(_, {diaryID}) => {
      const diary = await DiaryModel.findById(diaryID);
      return diary ? diary.comments : [];
    },
    getDiariesSearch: async (_, { term, limit, offset, selectedCountry, selectedContinent, sorting}) => {
      try {
        // Construct the query object
        const query = {
          $or: [],
        };
        // Add search term conditions if provided
        if (term) {
          query.$or.push(
            { description: new RegExp(term, 'i') },
            { country: new RegExp(term, 'i') },
            { continent: new RegExp(term, 'i') },
            { title: new RegExp(term, 'i') }
          );
        }
    
        // Add country filter if selectedCountry is provided
        if (selectedCountry) {
          query.$or.push(
            { description: new RegExp(selectedCountry, 'i') },
            { country: new RegExp(selectedCountry, 'i') },
            { continent: new RegExp(selectedCountry, 'i') },
            { title: new RegExp(selectedCountry, 'i') }
          );
        }
    
        // Add continent filter if selectedContinent is provided
        if (selectedContinent) {
          query.$or.push(
            { description: new RegExp(selectedContinent, 'i') },
            { country: new RegExp(selectedContinent, 'i') },
            { continent: new RegExp(selectedContinent, 'i') },
            { title: new RegExp(selectedContinent, 'i') }
          );
        }

        const sortedObject = parseStringToObject(sorting)
        // If no search term or filters are provided, fetch all diaries
        if (query.$or.length === 0) {
          return await DiaryModel.find().sort(sortedObject).skip(offset).limit(limit);
        }

        return await DiaryModel.find(query).sort(sortedObject).skip(offset).limit(limit);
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
    updateDiary: async (parent, { _id, title, img, description }) => {
      try {
        if (!mongoose.isValidObjectId(_id)) {
          throw new Error("Invalid ID format");
        }

        const updateFields: {
          title?: string;
          img?: string;
          description?: string;
        } = {};

        if (title) updateFields.title = title;
        if (img) updateFields.img = img;
        if (description) updateFields.description = description;
        
        const updatedDiary = await DiaryModel.findByIdAndUpdate(
          _id, 
          { $set: updateFields },
          { new: true }    
        );

        if (!updatedDiary) {
          return { affectedRows: 0, returning: null };
        }

        return { affectedRows: 1, returning: updatedDiary };
      } catch (error) {
        console.error("Sooo, there was an error updating the diary:", error);
        throw new Error("Failed to update diary entry, please try agai");
      }
    },
    deleteDiary: async (parent, { _id }) => {
      try {
        if (!mongoose.isValidObjectId(_id)) {
          throw new Error("Invalid ID format");
        }

        const deletedDiary = await DiaryModel.findByIdAndDelete(_id);

        if (!deletedDiary) {
          return { affectedRows: 0, message: "Diary was just not found" };
        }

        return { affectedRows: 1, message: "Diary deleted successfully!!!" };
      } catch (error) {
        console.error("Error deleting the diary:", error);
        throw new Error("Failed to delete diary entry, please try again");
      }
    },
  },
};

export { typeDefs, resolvers };
