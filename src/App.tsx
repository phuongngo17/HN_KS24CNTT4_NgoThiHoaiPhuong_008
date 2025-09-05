import React, { useEffect, useState } from 'react'
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
interface Movie {
  id: number;
  name: string;
  createAt: string
}
export default function App() {
  const [movies, setMovie] = useState<Movie[]>([]);
  const [editMovie, setEditMovie] = useState<Movie | null>(null);
  const [deleteMovie, setDeleteMovie] = useState<Movie | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem("movies");
    if (saved) {
      setMovie(JSON.parse(saved));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);
  const addMovies = (name: string) => {
    const newMovie: Movie = {
      id: Date.now(),
      name,
      createAt: new Date().toLocaleString(),
    };
    setMovie([...movies, newMovie]);
  };
  const updateMovie = (id: number, newName: string) => {
    setMovie(movies.map(m => (m.id === id ? { ...m, name: newName } : m)));
    setEditMovie(null);
  };
  const confirmDeleteMovie = (id: number) => {
    setMovie(movies.filter(m => m.id !== id));
    setDeleteMovie(null);
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-indigo-500 to-purple-500 text-white p-6'>
      <h1 className='text-3xl font-bold text-center mb-2'>Quản lý phim chiếu</h1>
      <p className='text-center mb-6'>Thêm,sửa và quản lý các bộ phim chuẩn bị được chiếu</p>
      <MovieForm onAdd={addMovies}></MovieForm>
      <div className='mt-6 bg-white/10 rounded-xl p-4'>
        <h2 className='text-2xl mb-4 text-center font-bold'>Danh sách phim</h2>
        <p className='text-center'>{movies.length} phim</p>
        <MovieList movies={movies} onEdit={setEditMovie} onDelete={setDeleteMovie}></MovieList>
        {movies.length === 0 && (
          <div className='text-center mt-6'>
            <h1 className='text-xl font-bold'>Chưa có phim nào</h1>
            <p>Hãy thêm phim đầu tiên để bắt đầu quản lý</p>
          </div>
        )}
      </div>
    </div>
  )
}
