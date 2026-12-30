import ModalBackdrop from "../ui/ModalBackdrop";


export default function JoinRoomModal({ isOpen, onClose }) {
    return (
        <ModalBackdrop isOpen={isOpen} onClose={onClose}>
            <h2 className="text-2xl font-bold mb-4">
                Join Room
            </h2>

            <input
                type="text"
                placeholder="Enter room code"
                className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="mt-4 w-full rounded-lg bg-green-600 py-3 text-white hover:bg-green-700">
                Join Room
            </button>
        </ModalBackdrop>
    );
}