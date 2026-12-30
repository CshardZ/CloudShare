import { useState } from "react";
import ModalBackdrop from "../ui/ModalBackdrop";

export default function CreateRoomModal({ isOpen, onClose, onSubmit }) {
    const [roomName, setRoomName] = useState("");
    const [roomPassword, setRoomPassword] = useState("");

    function handleSubmit(e) { // make this arrow func - and learn why the preventDefault() is required here.
        e.preventDefault();
        if (!roomName.trim() || !roomPassword.trim()) return;
        onSubmit?.({ roomName: roomName.trim(), roomPassword });
    }

    return (
        <ModalBackdrop isOpen={isOpen} onClose={onClose}>
            <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-3">
                <h2 className="text-lg font-semibold text-gray-900">
                    Create Room
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Room Name
                    </label>
                    <input
                        type="text"
                        className="w-full rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        onChange={(e) => setRoomName(e.target.value)}
                        required
                        autoComplete="off"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Room Password
                    </label>
                    <input
                        type="password"
                        className="w-full rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        onChange={(e) => setRoomPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                    />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                    <button
                        type="submit"
                        className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Create
                    </button>
                </div>
            </form>
        </ModalBackdrop>
    );
}