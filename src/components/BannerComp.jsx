import { Banner } from "flowbite-react";
import { useEffect, useState } from "react";

export default function BannerComp() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => {
        setMovie(data[10]);
      });
  }, []);

  if (!movie) return null;

  return (
    <Banner>
      <div className="relative w-full h-75 mb-10 overflow-hidden">
        <img src={movie.movie_banner} alt={movie.title} className="absolute inset-0 w-full h-full object-cover" />

        <div className="absolute inset-0 bg-black/60" />
      </div>
    </Banner>
  );
}
