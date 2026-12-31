import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { api } from "../api/client.js";


export default function RoomPage() {
  const location = useLocation();
  const room = location.state?.room; // state passed to react-router why useNavigate instance: state arg/key/attr
  const [ files, setFiles ] = useState([]);

  const fetchFiles = async () => {
    const response = await api.get(`/api/files/?roomId=${room?.roomId}`) // TODO: use params option instead template string to pass param 
    setFiles(response.data.files);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target); // e.target is collected form element
    const response = await api.post("/api/files/", formData);
    console.log("Uploaded file", response.data);
    e.target.reset(); // reset the form element and its fields
    fetchFiles();
    }

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <main>
      <h1>{room?.roomName}</h1>
      <p>Room ID: {room?.roomId}</p>
      <p>Status: {room?.status}</p>
      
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