export default function LocationComp({item}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center">
      <h3 className="font-bold">{item.climate}</h3>
      <p>{item.surface_water}</p> 
    </div>
  );
}