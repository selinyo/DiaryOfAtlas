import { ObjectId } from "mongodb";


/**
 * The Diary interface, used to interpret and quickly format
 * the data incoming from Apollo to use it in a typesafe way
 * @type {Diary} The Interface
 * */
export interface Diary {
  id: number;
  _id: ObjectId;
  title: string;
  continent: string,
  country: string,
  username: string,
  img: string | null,
  description: string,
  createdAt: number | string,
  updatedAt: number | string,
}

/**
 * The Country interface, used to generate the different
 * redners of filterBUtton.tsx and allow a quick
 * @type {Country} The Interface
 * */
export interface Country {
  _id: ObjectId;
  Continent: string;
  Country: string;
  Image: string;
  Diaries: [Diary];
}

/**
 * The CommentProps interface used to format data
 * from Diary querys from apollo, into different comments
 * belonging to the same diary.
 * @type {CommentProps} The Interface
 * */
export interface CommentProps {
  userName: string;
  _id: ObjectId;
  text: string,
  createdAt: number | string;
  updatedAt: number | string;
  onUpdate?: any;
  onDelete?: any;
};

/**
 * In order to bind all CommentProps to
 * a singular ObjectID of the diaryID variant
 * we made this interface
 * @type {CommentSectionProps}
 * */
export interface CommentSectionProps {
  diaryID: ObjectId;
}
