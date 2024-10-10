import { useState } from 'react';
import './App.css';
import Navbar from '@/components/Navbar.tsx';
import { useTheme } from '@mui/material/';


function App() {
  const [count, setCount] = useState(0);
  const theme = useTheme().palette;

  return (

  <>
      <h1 color={theme.primary.contrastText}>Vite + React</h1>
      <section className='card' color={'primary.dark'}>
        <button color={'primary.main'} onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </section>
      <p className='read-the-docs'>
        Click on the Vite and React logos to learn more
      </p>
    </>

  );
}

export default App;
