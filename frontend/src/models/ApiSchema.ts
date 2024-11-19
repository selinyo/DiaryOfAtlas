import { ObjectId } from "mongodb";

export interface Diary {
  id: number;
  _id: ObjectId;
  title: string;
  continent: string,
  country: string,
  username: string,
  img: string | null,
  description: string,
  //comments: [CommentProps],
  createdAt: number | string,
  updatedAt: number | string,
}

export interface Country {
  _id: ObjectId;
  Continent: string;
  Country: string;
  Image: string;
  Diaries: [Diary];
}

export interface CommentProps {
  userName: string;
  _id: ObjectId;
  text: string,
  createdAt: number | string;
  updatedAt: number | string;
  onUpdate?: any;
  onDelete?: any;
};

export interface CommentSectionProps {
  diaryID: ObjectId;
}
