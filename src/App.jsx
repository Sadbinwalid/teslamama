import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import FaresPage from './pages/FaresPage'
import ProfilePage from './pages/ProfilePage'
import SubmitFarePage from './pages/SubmitFarePage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="fares" element={<FaresPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="submit" element={<SubmitFarePage />} />
      </Route>
    </Routes>
  )
}
