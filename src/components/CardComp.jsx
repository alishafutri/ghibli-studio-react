import { useState } from "react";
import { Button } from "flowbite-react";
import ModalComp from "./ModalComp";

export default function CardComp({ item }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [showText, setShowText] = useState(false);

  return (
    <>
      <div className="w-auto rounded-xl overflow-hidden shadow-md cursor-pointer relative" onMouseEnter={() => setShowText(true)} onMouseLeave={() => setShowText(false)}>
        <img src={item.image} alt={item.title} className="w-full h-auto object-cover transition-transform duration-300" />

        {showText && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-end text-left p-3">
            <h5 className="text-white text-sm font-semibold">{item.title}</h5>
            <p className="text-gray-300 text-xs mt-1">{item.release_date}</p>
            <p className="text-gray-300 text-xs">{item.director}</p>

            <Button size="xs" color="green" className="mt-2" onClick={() => setModalOpen(true)}>
              Detail
            </Button>
          </div>
        )}
      </div>

      <ModalComp open={modalOpen} onClose={() => setModalOpen(false)} movie={item} />
    </>
  );
}
