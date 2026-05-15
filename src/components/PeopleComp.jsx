export default function PeopleComp({ movie }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center">
      <h3 className="font-bold">{movie.name}</h3>
      <p>{movie.gender}</p>
      <p>{movie.age}</p>
    </div>
  );
}