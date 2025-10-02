import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Ator } from './pages/ator/Ator';
import { EditarAtor } from './pages/ator/EditarAtor';
import { Diretor } from './pages/diretor/Diretor';
import { EditarDiretor } from './pages/diretor/EditarDiretor';
import { Classe } from './pages/classe/Classe';
import { EditarClasse } from './pages/classe/EditarClasse';

import { Header } from './components/Header';

export function RoutesApp() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Ator />} />
        <Route path='/editarAtor' element={<EditarAtor />} />
        <Route path='/editarDiretor' element={<EditarDiretor />} />
        <Route path='/diretor' element={<Diretor />} />
        <Route path='/classe' element={<Classe />} />
        <Route path='/editarclasse' element={<EditarClasse />} />
      </Routes>
    </BrowserRouter>
  );
}
