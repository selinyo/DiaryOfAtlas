import { ObjectId } from "mongodb";

export interface Diary {
  _id: ObjectId;
  title: string;
  username: User;
  img: string;
  description: string;
  country: String;
  continent: String;
}

export interface Country {
  _id: ObjectId;
  Country: string;
  Image: string;
  Continent: string;
  Diaries: [Diary];
}

export interface User {
    _id: ObjectId
    username: string
    name: string
    password: string
    Diaries: [Diary]
}

export interface SelectedCountry {
  Country: string;
  Continent: string;
}
