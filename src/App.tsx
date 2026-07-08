import { Routes, Route } from 'react-router-dom';
import AdminLayout from './components/layout/AdminLayout';
import MemberPage from './pages/memberPage';
import InstansiPage from './pages/instansiPage'; // TAMBAHIN IMPORT INI
import UnderConstructionPage from './pages/UnderConstructionPage';
import KecamatanPage from './pages/kecamatanPage'; // JANGAN LUPA IMPORT-NYA


function App() {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/master/member" element={<MemberPage />} />
        <Route path="/master/instansi" element={<InstansiPage />} /> {/* TAMBAHIN ROUTE INI */}
        <Route path="/master/kecamatan" element={<KecamatanPage />} />
        <Route path="*" element={<UnderConstructionPage />} />
      </Routes>
    </AdminLayout>
  );
}

export default App;