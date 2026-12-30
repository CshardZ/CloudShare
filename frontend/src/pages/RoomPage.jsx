import { useLocation } from "react-router";


export default function RoomPage() {
  const location = useLocation();
  const room = location.state.room; // state passed to react-router why useNavigate instance: state arg/key/attr

  // TODO: setup a useEffect hook to fetch all available files under this room on GET

  return (
    <main>
      <h1>{room.roomName}</h1>
      <p>Room ID: {room.roomId}</p>
      <p>Status: {room.status}</p>

      <h2>Files inside this room</h2>
      <ul>
        <li>Implementation pending</li>
      </ul>
    </main>
  );
}