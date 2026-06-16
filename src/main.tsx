import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import './index.css'
import { Welcome } from './Welcome.tsx'
import { MainNav } from './components/main_nav.tsx';
import Catalog from './Catalog.tsx';
import { PokemonPage } from './components/catalog/pokemon-page.tsx';
import { Favorites } from './Favorites.tsx';
import { SendMail } from './SendMail.tsx';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <main className="relative w-full h-screen">  
      <MainNav />
      <Routes>
        <Route index element={ <Welcome /> }/>

        <Route path="catalog">
          <Route index element={ <Catalog /> }/>
          <Route path=":pokeId" element={ <PokemonPage /> }/>
        </Route>

        <Route path="favorites" element={ <Favorites /> }/>

        <Route path="send-mail" element={ <SendMail /> }/>
      </Routes>
    </main>
  </BrowserRouter>,
)
