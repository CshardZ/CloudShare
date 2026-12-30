import { useState } from "react";
import CreateRoomModal from "../components/room/CreateRoomModal";
import JoinRoomModal from "../components/room/JoinRoomModal";

export default function HomePage() {
    const [activeModal, setActiveModal] = useState(null);

    return (
        <main>
            <h1>Home Page</h1>

            <div>
                <button onClick={() => setActiveModal("create")}>
                    Create Room
                </button>

                <button onClick={() => setActiveModal("join")}>
                    Join Room
                </button>
            </div>

            <CreateRoomModal
                isOpen={activeModal === "create"}
                onClose={() => setActiveModal(null)}
            />

            <JoinRoomModal
                isOpen={activeModal === "join"}
                onClose={() => setActiveModal(null)}
            />
        </main>
    );
}