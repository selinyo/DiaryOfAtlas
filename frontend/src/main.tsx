import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './utils/ThemeProvider.ts';
import { HashRouter } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import { ApolloProvider, ApolloClient, InMemoryCache, makeVar } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:4000/', //replace with VM address later
  cache: new InMemoryCache(),
});

export const filter = makeVar<String[]>([]);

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
