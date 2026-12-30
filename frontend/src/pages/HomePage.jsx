import { useState } from "react";
import { useNavigate } from "react-router";
import CreateRoomModal from "../components/room/CreateRoomModal";
import JoinRoomModal from "../components/room/JoinRoomModal";

import { api } from "../api/client.js";


export default function HomePage() {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);

  const handleCreateRoom = async (payload) => {
    const { data } = await api.post("/api/rooms", payload);
    setActiveModal(null);
    console.log("Created room:", data);
    navigate(`/room/${data.roomId}`, {
      state: { room: data },
    });
  }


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
        onSubmit={handleCreateRoom}
      />

      <JoinRoomModal
        isOpen={activeModal === "join"}
        onClose={() => setActiveModal(null)}
      />
    </main>
  );
}