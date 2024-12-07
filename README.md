# Diary of Atlas

Group 30: IT2810

Link to project: http://it2810-30.idi.ntnu.no/project2/

This is a website for writing and viewing travel diaries. Users are able to write a diary entry about a chosen country. It is also possible to interact with diary entries through favoriting, commenting and viewing them on the Explore page. Users need to log in as Admin to access the application's functionalities. Whenever a new diary entry is made, it will belong to a default user "Anonymous". The same holds for commenting, where all comments will be made by "Anonymous" as well. We have chosen to keep the login functionality as minimal as possible, because it was discouraged to make a more complex one.
Users are able to switch between darkmode and lightmode by clicking the toggle button to the upper right in the navbar. It is also possible to toggle "Green mode" by clicking the leaf button beside the darkmode/lightmode button, which will remove pictures (except for in [TravelDiaryInfo](T30-Project-2\frontend\src\components\TravelDiaryInfo.tsx)), and reduce hover animations.

## Functionalities

![ExplorePage](frontend/src/assets/explore.png)
ExplorePage: The page that displays all diaries. Users can search through titles, description, countries and continents.

![alt text](frontend/src/assets/mobileexplore.png)

The mobile version of FavoritePage, in dark mode.

![edit](frontend/src/assets/edit.png)
Functionality for editing DiaryCard.tsx-components.

![create](frontend/src/assets/create.png)
The page where users can create new diary entries.

![info](frontend/src/assets/description.png)
The info page of a diary entry, where users can read more about the entry, and also leave comments.

# To Run the project loally

**NB** If you want to run the server locally, you have to head over to the main.tsx file which lies in /src and change the uri to https://localhost:3001/ otherwise the uri will be the VM uri, which holds the latest updated server-calls.

To run the project, first clone the project:

```
git clone https://git.ntnu.no/IT2810-H24/T30-Project-2.git
```

Then, open two terminals. In the first one, change directory to backend:
From `T30-Project-2/` and then write: 
``` 
cd backend
``` 
and run the following command to install all dependencies:
```
npm install
``` 
When it has finished installing, run:
```
npm run dev
```
 The backend server will be running on localhost:3001 or VM.
With the backend server running, go to the second terminal and change directory to frontend: 
```
cd frontend
```
and then run:
```
npm install
``` 
here as well. After the installation is done, run:
```
npm run dev
```
The project will now be running on localhost:5173/project2.

# Run Tests

## Vitest/jest

To run the vitest/jest tests, first make sure to change directory to the frontend folder if you are not already there by using:

```
cd frontend
```

Then run:

```
npm run test -- --coverage
```

If you are not getting coverage up with the last command, try npx:
```
npx vitest run --coverage
```

## Cypress

To see and run the E2E cypress tests, you need to stay in the frontend-folder and run (make sure you have run `npm install`, if that did not work, make sure to run `npm install cypress --save-dev`). You can then run this in the terminal:

```
npm run cy:open
```

```
npm install cypress --save-dev
```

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

For managing states and keeping global states, we chose to use Zustand. Zustand requires a very small setup, which makes it easier to utilize unlike other state management solutions. As Zustands library is quite small, our main focus with using it has been to enhance performance (less-refetch), but also keep states for client organized.

## Accessibility & Sustainability

For Accessibility, we tried our best to have a tabular key navigatable website, by allowing the use of arrow keys and enter, as well as tab to navigate between different elements, without ever having to use mouseclicks. This is not as smooth of a user experience if website was navigated with a mouse, but it is adequate in its performance. Furthermore we have added ARIA-labels on most components, as well as alt-text on pictures to make it easier to navigate with text-to-speech/screen readers.

For sustainability, we have tried to keep the UI of our application as simple as possible, with minimal effects and animations.
As mentioned earlier, we have made it possible to toggle between lightmode and darkmode. "Green mode" can also be turned on to save energy spent on rendering images and hover animations. We utilize Apollo's useLazyQuery to only fetch data when needed, and Debounce to control query calls when searching for keywords in the search bar.

## Testing

### Vitest

This project uses Vitest together with jest for component testing. We chose this because it is efficient with a vite-setup as it fits Vite's configuration. project aswell as it being a requirement for this project.

### Cypress

To be able to perform automated E2E tests, we chose to use Cypress. Cypress is able to run end-to-end tests the same way a user would interact with the tested app. Cypress's end to end tests works fast and seamlessly, and setting up tests did not require much effort. As the E2E testing architecture is designed to run tests in the same envionment as the app, the tests would simulate real user stories which helps to find issues.

## Dependencies

The main dependencies used were as follows:

| Name              | Version |
| ----------------- | ------- |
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

```
.
└── T30-Project-2/
    ├── backend/
    │   ├── models/
    │   │   └── countryModel.ts/
    │   │       └── diaryModel.ts
    │   └── typeDefsAndResolvers/
    │       ├── parseStringToObject.ts
    │       └── typeDefsAndResolvers.ts
    └── frontend/
        ├── cypress/
        │   └── e2e/
        │       ├── CrudExample.cy.ts
        │       ├── ExplorePage.cy.ts
        │       ├── FilterButton.cy.ts
        │       ├── Responsiveness.cy.ts
        │       ├── Searchbar.cy.ts
        │       └── SortingButton.cy.ts
        └── src/
            ├── api/
            │   └── apolloQueries.ts
            ├── assets/
            │   ├── hijabigworl.jpg
            │   └── pictures used in README.md
            ├── components/
            │   ├── Buttons/
            │   │   ├── DeleteButton.tsx
            │   │   ├── FavoriteButton.tsx
            │   │   ├── FilterButton.tsx
            │   │   ├── GreenModeButton.tsx
            │   │   ├── LoginButton.tsx
            │   │   ├── ResetFilterButton.tsx
            │   │   ├── Searchbar.tsx
            │   │   ├── SortingButton.tsx
            │   │   └── UpdateButton.tsx
            │   ├── Comment.tsx
            │   ├── CommentSection.tsx
            │   ├── DiaryCard.tsx
            │   ├── Navbar.tsx
            │   └── TravelDiaryInfo.tsx
            ├── hooks/
            │   ├── CreatePageContents.tsx
            │   └── ExplorePageContents.tsx
            ├── models/
            │   └── ApiSchema.ts
            ├── pages/
            │   ├── CreatePage.tsx
            │   ├── ExplorePage.tsx
            │   ├── FavoritePage.tsx
            │   ├── HomePage.tsx
            │   └── LoginPage.tsx
            ├── store/
            │   ├── DiariesChangeStore.ts
            │   ├── FavoriteStore.ts
            │   └── UserSettingsStore.ts
            ├── test/
            │   ├── components/
            │   │   ├── DiaryCard.test.tsx
            │   │   ├── filterButton.test.tsx
            │   │   ├── Navbar.test.tsx
            │   │   ├── SortingButton.test.tsx
            │   │   └── TravelDiaryInfo.test.tsx
            │   ├── pages/
            │   │   ├── CreatePage.test.tsx
            │   │   ├── ExplorePage.test.tsx
            │   │   ├── FavoritePage.test.tsx
            │   │   └── HomePage.test.tsx
            │   └── setup.ts
            ├── utils/
            │   ├── FavoritesUtils.ts
            │   └── ThemeProvider.ts
            ├── App.tsx
            └── main.tsx
```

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

## Clarifications on delivery

Project was edited and re-delivered on the 7th of December because of a crucial bug which was found just the day after delivery. The bug was that there were countries/continents that could not be chosen as filter criterias, even though there existed DiaryCards written about them in the database. This also made some errors in the tests. These bugs are now fixed and both VM and Github-repository are now updated.