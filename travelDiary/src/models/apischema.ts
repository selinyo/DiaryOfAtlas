interface Continent {
  code: string;
  name: string;
}

export interface Country {
  code: string;
  name: string;
  capital: string;
  currency: string;
  languages: Language[];
  continent: Continent;
  emoji: string;
}

interface Language {
  name: string;
  native: string;
}
export enum Code {
  AF = "AF",
  An = "AN",
  As = "AS",
  Eu = "EU",
  Na = "NA",
  Oc = "OC",
  Sa = "SA",
}

export interface Destination {
  continent: Continent;
  country: Country;
  name: string;
  title: string;
  date: string;
  author: User;
  img: string;
  description: string;
}
export interface User {
    name: string;
    username: string;
}

export interface Comment {
  userID: string;
  commentID: string;
  text: string;
}

export interface CommentProps {
  onAddComment: (comment: string) => void;
}