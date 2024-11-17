# Diary of Atlas

Group 30: IT2810

Link to project: http://it2810-30.idi.ntnu.no/project2/ 

This is a website for writing and viewing travel diaries. Users are able to write a diary entry about a chosen country. It is also possible to interact with diary entries through favoriting, commenting and viewing them on the Explore page. There is no functionality for signup/logging in, so whenever a new diary entry is made, it will belong to a default user "Anonymous". The same holds for commenting, where all comments will be made by a default user "Anonymous" as well. 
Users are able to switch between darkmode and lightmode by clicking the toggle button to the right in the navbar.

In the next iteration, editing and deletion of comments will be available.

## Functionalities
![ExplorePage](frontend/src/assets/explore.png)
ExplorePage: The page that displays all diaries. Users can search through titles, description, countries and continents. 

![alt text](frontend/src/assets/mobileexplore.png)

The mobile version of FavoritePage, in light mode.

![edit](frontend/src/assets/edit.png)
Functionality for editing TravelDiary.tsx-components.

![create](frontend/src/assets/create.png)
The page where users can create new diary entries.

![info](frontend/src/assets/info.png)
The info page of a diary entry, where users can read more about the entry, and also leave comments.

## Bugs
#### Favoriting TravelDiaries: 
As of now the favorite function works by inserting the entire favorited diary into localStorage, and using the information to both render and check the favorited state. This however means that if a user favorites a diary, and another user deletes said diary, then that diary will still show up on the first user's computer, but not on the second user's. This is because the favorite function passes an entire diary into localStorage, which allows it to render full diaries that should not exist. A way to counteract this would be to insert only the diary ID (taken from the database) into localStorage, and check if said ID exists in the database. Then, query the resulting diaries out.

#### Search bar:
When searching and pressing enter, the input should not disappear. However, it disappears if the input results in zero matching diaries, and if inputs with no matches are searched on multiple times. The entire page rerenders with a "loading.." message also, instead of just modifying the search result.

We aim to fix these bugs in the next iteration.

#### Filtering:
When filtering, if you press on a filter and then search, it will search for alligible diaries in the database aswell as showing the filter and keep filtered item. This means if you filter, and then search for unalligable diaries, then all filtered diaries should still show. We want to change this so that the search is within the filter for the next iteration. Same for oppospite scenario of searching and then filtering.

## Tech Stack
### Frontend
The project is made with TypeScript, React and Vite. For styling of components, MaterialUI and CSS was used. MaterialUI is an open-source React component library that provides building blocks for easy styling of components, through their Emotion-based styling solution.
We have used images from Unsplash API for some of the diaries in our database.
For fetching the countries and continents, we used the [Countries by Continent](https://www.kaggle.com/datasets/hserdaraltan/countries-by-continent?resource=download) dataset from Kaggle.

### Backend
This project uses MongoDB as its NoSQL database, and data querying/modification is done with a GraphQL API. To make use of GraphQL API, an Apollo Server is used to provide the environment for managing and serving these API requests.

We chose MongoDB for our database as we had no need to keep track of relations between data. It was also easier for us to learn and work with data in a JSON document format. With this in mind and GraphQL as requirement, Apollo seemed like the perfect server for the project.

# Run the project
To run the project, first clone the project:
```
git clone https://git.ntnu.no/IT2810-H24/T30-Project-2.git
```
Then, open two terminals. In the first one, change directory to backend:
  `cd backend` and run `npm install` to install dependencies. When it has finished installing, run `npm run dev`. The backend server will be running on localhost:4000. 
  With the backend server running, go to the second terminal and change directory to frontend: `cd frontend`, and run `npm install` here as well. After the installation is done, run `npm run dev`. The project will be running on localhost:5173/project2.


## Dependencies
The main dependencies used were as follows:

| Name                 | Version | 
|----------------------|---------|
| Node                 | 22.6.0  |
| npm                  | 10.4.0  |
| Eslint               | 9.11.1  |
| TypeScript-Eslint    | 8.8.0   |
| Vite                 | 5.4.8   |
| GraphQL              | 16.9.0  |
| MongoDB              | 6.9.0   |
| Express              | 4.21.1  |
| Apollo Client        | 3.11.8  |
| React-Dom            | 18.3.1  |
| React-Router-Dom     | 6.26.2  |
| Prettier             | 3.3.3   |
| MaterialUI           | 6.1.2   |
| Emotion              | 13.3.3  |
| React                | 18.3.1  |

#### Prettier
Prettier was used for reformatting code and ensuring a standardized way of writing, with the config.
The group decided the project example for the [Prettier Config](.prettierrc), was a good standard to follow.
#### Eslint
Eslint was implemented as a highlighter against, errors, weaknesses and warnings.
Eslint ensured that the `npm run build`, would almost certainly run without fault.


## Project Setup
The project was generated with
`npm create vite@latest prosjekt2 -- --template react-ts`
we used the template and expanded on it further.
The folder structure is as follows:
````
.
└── T30-Project-2
    ├── backend
    │   ├── models
    │   │   ├── countryModel.ts
    │   │   └── diaryModel.ts
    │   └── typeDefsAndResolvers
    │       └── typeDefsAndResolvers.ts
    └── frontend
        └── src
            ├── api
            │   └── apolloQueries.ts
            ├── app
            ├── assets
            │   └── hijabigworl.jpg
            ├── components
            │   ├── Buttons
            │   │   ├── DeleteButton.tsx
            │   │   ├── FavoriteButton.tsx
            │   │   ├── Searchbar.tsx
            │   │   └── UpdateButton.tsx
            │   ├── Comment.tsx
            │   ├── CommentSection.tsx
            │   ├── Navbar.tsx
            │   ├── TravelDiaryCard.tsx
            │   └── TravelDiaryInfo.tsx
            ├── models
            │   └── ApiSchema.ts
            ├── pages
            │   ├── CreatePage.tsx
            │   ├── ExplorePage.tsx
            │   ├── FavoritePage.tsx
            │   └── HomePage.tsx
            ├── utils
            │   ├── FavoritesUtils.ts
            │   └── ThemeProvider.ts
            ├── App.css
            ├── App.tsx
            ├── index.css
            └── main.tsx
````
#### [backend/Models](T30-Project-2/backend/models)
This folder contains the schemas for the collections in our MongoDB database, and are used in [resolvers](T30-Project-2/backend/models/typeDefsAndResolvers/typeDefsAndResolvers.ts) for GraphQL.

#### [typeDefsAndResolvers](T30-Project-2/backend/models/typeDefsAndResolvers/typeDefsAndResolvers.ts)
This folder contains the type definitions for queries/mutations, and resolvers for GraphQL.

#### [api](T30-Project-2/frontend/src/api/)
This folder contains all queries and mutations for GraphQL to be processed in Apollo.

#### [components](T30-Project-2/frontend/src/components)
This folder contains all React components used in the project. 

#### [frontend/Models](T30-Project-2/frontend/src/models)
This folder contains the interfaces to format the responses from GraphQL API.

#### [pages](T30-Project-2/frontend/src/pages)
This folder contains all React page-components used in the project.

#### [utils](T30-Project-2/frontend/src/utils)
This folder contains [ThemeProvider.ts](T30-Project-2/frontend/src/utils/ThemeProvider.ts), which is the main styling theme of the project. The folder also contains [FavoritesUtils.ts](T30-Project-2/frontend/src/utils/FavoritesUtils.ts), which manages state for favoriting TravelDiary.tsx-components.

#### [App.tsx](T30-Project-2/frontend/src/App.tsx)
App.tsx is where all Routes for the different pages in the project are contained.

#### [Main.tsx](T30-Project-2/frontend/src/Main.tsx)
Main.tsx contains App.tsx within a HashRouter, and also sets up connection with Apollo server.

## Dataset
[Countries by Continent](https://www.kaggle.com/datasets/hserdaraltan/countries-by-continent?resource=download)



