/**
 * App.jsx
 * What: Root application component.
 * Why:  Wraps the entire app in React Router's BrowserRouter and renders
 *       AppRoutes, which defines all page routes.
 * Where: src/App.jsx
 */

import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
