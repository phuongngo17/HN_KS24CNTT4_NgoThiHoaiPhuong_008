import React from "react";
import { Movie } from "../App";

type Props = {
  movies: Movie[];
  onEdit: (m: Movie) => void;
  onDelete: (m: Movie) => void;
};

export default function MovieList({ movies, onEdit, onDelete }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {movies.map(movie => (
        <div key={movie.id} className="bg-white text-black rounded-xl p-4 shadow-md">
          <h3 className="font-bold text-lg">{movie.name}</h3>
          <p className="text-sm text-gray-600">📅 {movie.createdAt}</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => onEdit(movie)}
              className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
            >
              ✏️ Sửa
            </button>
            <button
              onClick={() => onDelete(movie)}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              🗑️ Xoá
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
