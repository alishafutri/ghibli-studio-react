export default function VehicleComp({item}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center">
      <h3 className="font-bold">{item.name}</h3>
      <p className="font-semibold">{item.vehicle_class}</p> 
      <p>{item.description}</p> 
    </div>
  );    
}