import { useEffect, useState } from "react";
import CardComp from "./CardComp";
import SearchComp from "../components/SearchComp";
import DropdownComp from "./DropdownComp";

export default function CardList() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  function processSearch(event) {
    setSearch(event.target.value);
  }

  function processSort(type) {
    setSortType(type);
  }

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortType === "tahun terbaru") {
      return Number(b.release_date) - Number(a.release_date);
    } else if (sortType === "tahun terlama") {
      return Number(a.release_date) - Number(b.release_date);
    } else if (sortType === "alfabet menaik") {
      return a.title.localeCompare(b.title);
    } else if (sortType === "alfabet menurun") {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  return (
    <section className="bg-white px-40 py-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-black">
          Movies of Studio Ghibli
        </h2>

        <div className="flex gap-3 w-96">
          <SearchComp processSearch={processSearch} />
          <DropdownComp processSort={processSort} />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
        {sortedMovies.map((movie) => (
          <CardComp key={movie.id} item={movie} />
        ))}
      </div>
    </section>
  );
}