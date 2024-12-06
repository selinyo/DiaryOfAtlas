import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './utils/ThemeProvider.ts';
import { HashRouter } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import { ApolloProvider, ApolloClient, InMemoryCache } from '@apollo/client';

//Creates connection with Apollo Server
const client = new ApolloClient({
  //http://it2810-30.idi.ntnu.no:3001/project2/
  uri: 'http://it2810-30.idi.ntnu.no:3001/project2/', //replace with VM address later
  cache: new InMemoryCache(),
});

createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <StrictMode>
      <ThemeProvider theme={theme}>
        <ApolloProvider client={client}>
          <Navbar />
          <App />
        </ApolloProvider>
      </ThemeProvider>
    </StrictMode>
  </HashRouter>,
);
