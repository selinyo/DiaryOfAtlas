import { ObjectId } from "mongodb";

export interface Diary {
  id: number;
  _id: ObjectId;
  title: string;
  continent: string,
  country: string,
  userId: string | null,
  username: string | null;
  img: string | null;
  description: string;
  createdAt: string,
  updatedAt: string,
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
  //diaryID: ObjectId,
  text: string,
  createdAt: String;
  updatedAt: String;
  onUpdate?: any;
  onDelete?: any;
};

export interface CommentSectionProps {
  diaryID: ObjectId;
}
