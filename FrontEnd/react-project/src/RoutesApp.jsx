import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { ConsultaTitulo } from './pages/consulta/ConsultaTitulo';
import { Ator } from './pages/ator/Ator';
import { EditarAtor } from './pages/ator/EditarAtor';
import { Diretor } from './pages/diretor/Diretor';
import { EditarDiretor } from './pages/diretor/EditarDiretor';
import { Classe } from './pages/classe/Classe';
import { EditarClasse } from './pages/classe/EditarClasse';
import { Title } from './pages/titulo/Title';
import { EditarTitle } from './pages/titulo/EditarTitle';
import { Item } from './pages/item/Item';
import { EditarItem } from './pages/item/EditarItem';
import { Socio } from './pages/socio/Socio';
import { EditarSocio } from './pages/socio/EditarSocio';
import { Dependente } from './pages/dependente/Dependente';
import { EditarDependente } from './pages/dependente/EditarDependente';
import { Locacao } from './pages/locacao/Locacao';
import { EditarLocacao } from './pages/locacao/EditarLocacao';

import { Sidebar } from './components/Sidebar';

export function RoutesApp() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64">
          <Routes>
            <Route path='/' element={<ConsultaTitulo />} />
            <Route path='/ator' element={<Ator />} />
            <Route path='/editarAtor' element={<EditarAtor />} />
            <Route path='/editarDiretor' element={<EditarDiretor />} />
            <Route path='/diretor' element={<Diretor />} />
            <Route path='/classe' element={<Classe />} />
            <Route path='/editarclasse' element={<EditarClasse />} />
            <Route path='/titulo' element={<Title />} />
            <Route path='/editarTitulo' element={<EditarTitle />} />
            <Route path='/item' element={<Item />} />
            <Route path='/editarItem' element={<EditarItem />} />
            <Route path='/socio' element={<Socio />} />
            <Route path='/editarSocio' element={<EditarSocio />} />
            <Route path='/dependente' element={<Dependente />} />
            <Route path='/editarDependente' element={<EditarDependente />} />
            <Route path='/locacao' element={<Locacao />} />
            <Route path='/editarLocacao' element={<EditarLocacao />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
