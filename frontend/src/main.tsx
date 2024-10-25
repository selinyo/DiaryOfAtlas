import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './hooks/ThemeProvider.ts';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import { ApolloProvider, ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:4000/', //replace with VM address later
  cache: new InMemoryCache(),
});

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <ThemeProvider theme={theme}>
        <ApolloProvider client={client}>
          <Navbar />
          <App />
        </ApolloProvider>
      </ThemeProvider>
    </StrictMode>
  </BrowserRouter>,
);
