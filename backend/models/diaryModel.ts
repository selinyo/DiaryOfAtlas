import { model, Schema } from 'mongoose'; 

const diarySchema = new Schema(
  {
    title: { type: String, required: true },
    continent: { type: String },
    country: { type: String },
    userId: { type: Schema.Types.ObjectId, ref: 'Users' },
    username: { type: String },
    img: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

const Diary = model('Diary', diarySchema, 'Diaries');

export default Diary;
