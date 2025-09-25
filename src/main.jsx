import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MyProvider } from './context/Context';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import AdminPanel from './pages/AdminPanel';
import AdminGenres from './pages/AdminGenres';
import AdminArtist from './pages/AdminArtist';
import AdminAlbums from './pages/AdminAlbums';
import AdminSong from './pages/AdminSong';
import SongEdit from './pages/SongEdit';
import ArtistEdit from './pages/ArtistEdit';
import ArtistDetail from './pages/ArtistDetail';
import AlbumEdit from './pages/AlbumEdit';
import AlbumDetail from './pages/AlbumDetail';
import GenreEdit from './pages/GenreEdit';
import GenreDetail from './pages/GenreDetail';

import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            
            <Route path="search" element={<Search />} />
            <Route path="genres/:id" element={<GenreDetail />} />
            <Route path="artists/:id" element={<ArtistDetail />} />
            <Route path="albums/:id" element={<AlbumDetail />} />

            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/artists" element={<AdminArtist />} />
            <Route path="/admin/artists/new" element={<ArtistEdit />} />
            <Route path="/admin/artists/:id/edit" element={<ArtistEdit />} />

            <Route path="/admin/songs" element={<AdminSong />} />
            <Route path="/admin/songs/new" element={<SongEdit />} />
            <Route path="/admin/songs/:id/edit" element={<SongEdit />} />

            <Route path="/admin/albums" element={<AdminAlbums />} />
            <Route path="/admin/albums/new" element={<AlbumEdit />} />
            <Route path="/admin/albums/:id/edit" element={<AlbumEdit />} />

            <Route path="/admin/genres" element={<AdminGenres />} />
            <Route path="/admin/genres/new" element={<GenreEdit />} />
            <Route path="/admin/genres/:id/edit" element={<GenreEdit />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </MyProvider>
  </StrictMode>
);  