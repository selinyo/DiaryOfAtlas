interface Continent {
  code: Code;
  name: string;
  countries: Country[];
}

interface Country {
  code: string;
  name: string;
  native: string;
  capital: string;
  currency: string;
  languages: Language[];
  continent: Continent;
  emoji: string;
  emojiU: string;
}

interface Language {
  code: string;
  name: string;
  native: string;
  rtl: number;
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

interface Destination {
  continent: Continent
  country: Country
  name: string
  title: string
  date: Date
  author: User


}
interface User{
    name: string
    username: string
    password: string
    destinations: Destination[]

}