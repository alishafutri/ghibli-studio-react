import { Modal, ModalBody ,Button, ModalFooter, ModalHeader } from "flowbite-react";

export default function ModalComp({ open, onClose, movie }) {
  if (!movie) return null;

  return (
    <Modal show={open} onClose={onClose} size="4xl">
      <ModalHeader>{movie.title}</ModalHeader>

      <ModalBody>
        <div className="flex flex-col md:flex-row gap-6">
          
          <div className="md:w-1/3">
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full rounded-lg shadow-md"
            />
          </div>

          <div className="md:w-2/3 space-y-3">
            <p><span className="font-semibold">Director:</span> {movie.director}</p>
            <p><span className="font-semibold">Producer:</span> {movie.producer}</p>
            <p><span className="font-semibold">Release Date:</span> {movie.release_date}</p>
            <p><span className="font-semibold">Running Time:</span> {movie.running_time} minutes</p>

            <div className="mt-4">
              <p className="text-gray-700 leading-relaxed">
                {movie.description}
              </p>
            </div>
          </div>

        </div>
      </ModalBody>

      <ModalFooter>
        <Button color="green" onClick={onClose}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
}