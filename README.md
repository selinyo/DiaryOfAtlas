# Diary of Atlas

Group 30: IT2810

Link to project: http://it2810-30.idi.ntnu.no/project2/ 

This is a website for writing and viewing travel diaries. Users are able to write a diary entry about a chosen country. It is also possible to interact with diary entries through favoriting, commenting and viewing them on the Explore page. There is no functionality for signup/logging in, so whenever a new diary entry is made, it will belong to a default user "Anonymous". The same holds for commenting, where all comments will be made by a default user "Anonymous" as well. 
Users are able to switch between darkmode and lightmode by clicking the toggle button to the right in the navbar.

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

# Run the project
To run the project, first clone the project:
```
git clone https://git.ntnu.no/IT2810-H24/T30-Project-2.git
```
Then, open two terminals. In the first one, change directory to backend:
  `cd backend` and run `npm install` to install dependencies. When it has finished installing, run `npm run dev`. The backend server will be running on localhost:4000. 
  With the backend server running, go to the second terminal and change directory to frontend: `cd frontend`, and run `npm install` here as well. After the installation is done, run `npm run dev`. The project will be running on localhost:5173/project2.

# Run Tests
## Vitest/jest
To run the vitest/jest tests, first make sure to change directory to the frontend folder by using:
```
cd frontend
```
Then run:
```
npm run test -- --coverage
```

## Cypress
To see and run the E2E cypress tests, you need to stay in the frontend-folder and run (make sure you have run `npm install`, if that did not work, make sure to run `npm install cypress --save-dev`). You can then run this in the terminal:
```
npm run cy:open
```
Also another ting to is that the package.json in frontend cannot have a line called:
  "type":"module", otherwise the npm command vil not run. Test coverage is not possible 
with cypress as of now for our project, but you can still run all the tests and see them in live.
Furthermore if you are missing an installation then you can also download it directly.
```
npm install cypress --save-dev
```
## Bugs
#### Removing Diary Favorite: 
When removing liked diary from FavoritePage.tsx, the grid will not update immediately. The grid will therefore still hold onto the unliked diary. Want to make it so it updates immediately for the last delivery.
Furthermore if there is no Favorites that show up, despite liking one, try to delete your local storage, and retry. A bug is that we had a previous method to implement the favorite function, but since we changed the data format, it will now crash in rendering if you have both the old and new favorite diary local storage data format.
## Tech Stack
### Frontend
The project is made with TypeScript, React and Vite. For styling of components, MaterialUI and CSS was used. MaterialUI is an open-source React component library that provides building blocks for easy styling of components, through their Emotion-based styling solution.
We have used images from Unsplash API for some of the diaries in our database.
For fetching the countries and continents, we used the [Countries by Continent](https://www.kaggle.com/datasets/hserdaraltan/countries-by-continent?resource=download) dataset from Kaggle.

### Backend
This project uses MongoDB as its NoSQL database, and data querying/modification is done with a GraphQL API. To make use of GraphQL API, an Apollo Server is used to provide the environment for managing and serving these API requests.

We chose MongoDB for our database as we had no need to keep track of relations between data. It was also easier for us to learn and work with data in a JSON document format. With this in mind and GraphQL as requirement, Apollo seemed like the perfect server for the project.

## State management

### Zustand

For managing states and keeping global states, we chose to use Zustand. Zustand requires a very small setup, which makes it easier to set up unlike other state management solutions. As Zustands library is quite small, our main focus with using Zustand has been to enhance performance.

### Accessibility
For Accessability we tried our best to have a tabular key navigatable website, by allowing the use of arrow keys and enter, as well as tab to navigate between different elements, without ever having to use mouseclicks. This is not as smooth of a user experience if website was navigated with a mouse, but it is adequate in its performance. Furthermore we have take use of aria-labeling as well as alt-text on pictures to let it be easier to navigate with through text to speech, this sadly does not have as broad of an implementation as we would have wished for, and wil look forward to complete it fully in the next iteration
### Sustainability
For sustainability we have added a light mode aswell as a dark mode.

## Testing
### Vitest
This project uses Vitest together with jest for component testing. We chose this because it is efficient with a vite-setup as it fits Vite's configuration. project aswell as it being a requirement for this project. 

### Cypress
To be able to perform automated E2E tests, we chose to use Cypress. Cypress is able to run end-to-end tests the same way a user would interact with the tested app. Cypress's end to end tests works fast and seamlessly, and setting up tests did not require much effort. As the E2E testing architecture is designed to run tests in the same envionment as the app, the tests would simulate real user stories which helps to find issues.

## Dependencies
The main dependencies used were as follows:

| Name              | Version | 
|-------------------|---------|
| Node              | 22.6.0  |
| npm               | 10.4.0  |
| Eslint            | 9.11.1  |
| TypeScript-Eslint | 8.8.0   |
| Vite              | 5.4.8   |
| GraphQL           | 16.9.0  |
| MongoDB           | 6.9.0   |
| Express           | 4.21.1  |
| Apollo Client     | 3.11.8  |
| React-Dom         | 18.3.1  |
| React-Router-Dom  | 6.26.2  |
| Prettier          | 3.3.3   |
| MaterialUI        | 6.1.2   |
| Emotion           | 13.3.3  |
| React             | 18.3.1  |
| Cypress           | 13.16.8 |
| Jest              | 29.7.0  |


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
    |       |--- parseStringToObject.ts
    │       └── typeDefsAndResolvers.ts
    └── frontend
        └── src
            ├── api
            │   └── apolloQueries.ts
            ├── assets
            │   └── hijabigworl.jpg
            ├── components
            │   ├── Buttons
            │   │   ├── DeleteButton.tsx
            │   │   ├── FavoriteButton.tsx
            │   │   ├── Searchbar.tsx
            |   |   ├── FilterButtons.tsx
            │   │   └── UpdateButton.tsx
            │   ├── Comment.tsx
            │   ├── CommentSection.tsx
            │   ├── Navbar.tsx
            │   ├── DiaryCard.tsx
            │   └── TravelDiaryInfo.tsx
            ├── models
            │   └── ApiSchema.ts
            ├── hooks
            │   │── CreatePageContent.tsx
            |   └── ExplorePageContent.tsx
            ├── pages
            │   ├── CreatePage.tsx
            │   ├── ExplorePage.tsx
            │   ├── FavoritePage.tsx
            │   └── HomePage.tsx
            ├── store
            │   ├── DiariesChangeStore.ts
            │   └── FavoriteStore.ts
            ├── utils
            │   ├── FavoritesUtils.ts
            │   └── ThemeProvider.ts
            |-- test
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



