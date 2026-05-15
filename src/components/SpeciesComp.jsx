export default function SpeciesComp({item}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center">
      <h3 className="font-bold">{item.name}</h3>
      <p>{item.classification}</p>
    </div>
  );
}