import { Types, model, Schema } from 'mongoose';

const commentSchema = new Schema(
  {
    userName: { type: String, required: true },
    text: { type: String, required: true },
    createdAt: {type: Date},
    updatedAt: {type: Date}
  },
  { timestamps: true }
);

const diarySchema = new Schema(
  {
    title: { type: String, required: true },
    continent: { type: String },
    country: { type: String },
    username: { type: String },
    img: { type: String },
    description: { type: String },
    createdAt: {type: Date},
    updatedAt: {type: Date},
    comments: {type: [commentSchema]},
    likes: { type: Number }
  },
  { timestamps: true }
);

const DiaryModel = model('Diary', diarySchema, 'Diaries');

export default DiaryModel;
