import { model, Schema } from 'mongoose';

const diarySchema = new Schema(
  {
    title: { type: String, required: true },
    continent: { type: String },
    country: { type: String },
    username: { type: String },
    img: { type: String },
    description: { type: String },
    createdAt: {type: String},
    updatedAt: {type: String}
  },
  { timestamps: true }
);

const DiaryModel = model('Diary', diarySchema, 'Diaries');

export default DiaryModel;
