import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    env: {
      BASE_URL: 'http://localhost:5173/project2',
    },
  },
});
