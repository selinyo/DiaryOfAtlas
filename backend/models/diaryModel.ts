import { Types, model, Schema } from 'mongoose'; 

const commentSchema = new Schema(
  {
    commentID: { type: Types.ObjectId, default: new Types.ObjectId() }, // Unique ID for each comment
    name: { type: String, required: true }, // Name of the commenter
    text: { type: String, required: true }, // Comment text
  },
  { timestamps: true } // Adds createdAt and updatedAt fields
);

const diarySchema = new Schema(
  {
    title: { type: String, required: true },
    continent: { type: String },
    country: { type: String },
    username: { type: String },
    img: { type: String },
    description: { type: String },
    comments: [commentSchema],
    createdAt: {type: Date},
    updatedAt: {type: Date}
  },
  { timestamps: true }
);

const DiaryModel = model('Diary', diarySchema, 'Diaries');

export default DiaryModel;
