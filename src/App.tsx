import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/Layout/Layout'
import { FilterPage } from './pages/FilterPage'
import { HomePage } from './pages/HomePage'
import { ModalPage } from './pages/ModalPage'
import { MultiStepFormPage } from './pages/MultiStepFormPage'
import { SortPage } from './pages/SortPage'
import { TablePage } from './pages/TablePage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="sort" element={<SortPage />} />
        <Route path="filter" element={<FilterPage />} />
        <Route path="form" element={<MultiStepFormPage />} />
        <Route path="modal" element={<ModalPage />} />
        <Route path="table" element={<TablePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
