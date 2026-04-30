import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import FaresPage from './pages/FaresPage'
import ProfilePage from './pages/ProfilePage'
import SubmitFarePage from './pages/SubmitFarePage'

export default function App() {
  return (
    <div className="flex h-[100dvh] bg-zinc-950 justify-center">
      <div className="relative w-full max-w-[430px] h-[100dvh] overflow-hidden shadow-2xl">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="fares" element={<FaresPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="submit" element={<SubmitFarePage />} />
          </Route>
        </Routes>
      </div>
    </div>
  )
}
