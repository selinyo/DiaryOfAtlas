import mongoose from 'mongoose';

const countrySchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  Country: {
    type: String,
    required: true,
  },
  Continent: {
    type: String,
    required: true,
  }
});

const CountryModel = mongoose.model('Country', countrySchema, 'Countries');

export default CountryModel;