import './App.css'
import { Routes, Route } from "react-router"
import Layout from "./components/fixedComponents/Layout";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Album from "./pages/Album";
import Artist from "./pages/Artist";
import NotFound from './pages/NotFound';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="album/:albumId" element={<Album />} />
          <Route path="artist/:artistId" element={<Artist />} />
          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </>
  )
}

export default App
