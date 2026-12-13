import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { SnackbarProvider } from 'notistack';
import { ROUTES } from './constants/navigation';
import Layout from './components/layout/Layout';
import Accueil from './pages/accueil/Accueil';
import PageContact from './pages/contact/PageContact';
import Labo from './pages/labo/Labo';
import Mariages from './pages/mariages/Mariages';
import NonTrouve from './pages/nonTrouve/NonTrouve';
import Portraits from './pages/portraits/Portraits';
import RobotPhoto from './pages/robotPhoto/RobotPhoto';
import Scolaires from './pages/scolaires/Scolaires';
import './global.css';

const racine = document.getElementById('root');
if (racine === null) {
  throw new Error('Élément #root introuvable dans index.html');
}

createRoot(racine).render(
  <StrictMode>
    <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      {/* basename suit l'option « base » de Vite (sous-dossier sur GitHub Pages). */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.accueil} element={<Accueil />} />
            <Route path={ROUTES.portraits} element={<Portraits />} />
            <Route path={ROUTES.mariages} element={<Mariages />} />
            <Route path={ROUTES.scolaires} element={<Scolaires />} />
            <Route path={ROUTES.robot} element={<RobotPhoto />} />
            <Route path={ROUTES.labo} element={<Labo />} />
            <Route path={ROUTES.contact} element={<PageContact />} />
            <Route path="*" element={<NonTrouve />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  </StrictMode>,
);
