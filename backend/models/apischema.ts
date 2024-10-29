import { model, Schema } from 'mongoose';

const continentSchema = new Schema(
  {
    name: { type: String, required: true },
  },
  { timestamps: true }
);

const countrySchema = new Schema(
  {
    name: { type: String, required: true },
    capital: { type: String, required: true },
    currency: { type: String, required: true },
    continent: { type: Schema.Types.ObjectId, ref: 'Continent' },
  },
  { timestamps: true }
);

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true },
  },
  { timestamps: true }
);

const destinationSchema = new Schema(
  {
    continent: { type: Schema.Types.ObjectId, ref: 'Continent' }, 
    country: { type: Schema.Types.ObjectId, ref: 'Country' }, 
    name: { type: String, required: true },
    title: { type: String, required: true },
    date: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'User' }, 
    img: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export const Continent = model('Continent', continentSchema);
export const Country = model('Country', countrySchema);
export const User = model('User', userSchema);
export const Diary = model('Diary', destinationSchema);
