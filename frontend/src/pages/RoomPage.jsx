import { useState, useEffect } from "react";
import { useParams } from "react-router"; // for accessing current URL we are in
import { api } from "../api/client.js";


export default function RoomPage() {
  const [ room, setRoom ] = useState({});
  const [ files, setFiles ] = useState([]);

  const { roomId } = useParams();

  // Room page setup
  useEffect(() => {
    fetchFiles();
    fetchRoom();
  }, []);


  async function fetchRoom() {
    const response = await api.get(`/api/rooms/${roomId}`);
    setRoom(response.data);
  }

  async function fetchFiles() {
    const response = await api.get(`/api/files/${roomId}`);
    setFiles(response.data.files);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target); // e.target is collected form element
    const response = await api.post("/api/files/", formData);
    console.log("Uploaded file", response.data);
    e.target.reset(); // reset the form element and its fields
    fetchFiles();
  }


  return (
    <main>
      <h1>{room.roomName}</h1>
      <p>Room ID: {room.roomId}</p>
      
      <hr />

      <form onSubmit={handleSubmit}>
        <input type="file" name="uploaded_file" />
        <button type="submit">Upload</button>
      </form>

      <hr />

      <h2>Files inside this room</h2>
      <ul>
        {
          files.map((file, index) => {
            return (
              <li key={index}>
                {index + 1}. {file.object_key}
              </li>
            )
          })
        }
      </ul>
    </main>
  );
}