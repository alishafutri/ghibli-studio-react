import { useEffect, useState } from "react";
import PeopleComp from "../components/PeopleComp";
import SpeciesComp from "../components/SpeciesComp";
import VehicleComp from "../components/VehicleComp";
import LocationComp from "../components/LocationComp";

export default function Explore() {
  const [people, setPeople] = useState([]);
  const [species, setSpecies] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const peopleData = await fetch("https://ghibliapi.vercel.app/people").then((res) => res.json());
      const speciesData = await fetch("https://ghibliapi.vercel.app/species").then((res) => res.json());
      const vehiclesData = await fetch("https://ghibliapi.vercel.app/vehicles").then((res) => res.json());
      const locationsData = await fetch("https://ghibliapi.vercel.app/locations").then((res) => res.json());

      setPeople(peopleData);
      setSpecies(speciesData);
      setVehicles(vehiclesData);
      setLocations(locationsData);
    }

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        <section>
          <h2 className="text-3xl font-bold mb-6">People</h2>
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {people.map((item) => (
              <div key={item.id} className="min-w-64 snap-start shrink-0">
                <PeopleComp movie={item} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Species</h2>
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {species.map((item) => (
              <div key={item.id} className="min-w-64 snap-start shrink-0">
                <SpeciesComp item={item} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Vehicles</h2>
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {vehicles.map((item) => (
              <div key={item.id} className="min-w-64 snap-start shrink-0">
                <VehicleComp item={item} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Locations</h2>
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {locations.map((item) => (
              <div key={item.id} className="min-w-64 snap-start shrink-0">
                <LocationComp item={item} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
