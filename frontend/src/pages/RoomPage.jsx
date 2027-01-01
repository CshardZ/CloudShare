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
    const response = await api.post(`/api/files/${room.roomId}`, formData);
    console.log("Uploaded file", response.data);
    e.target.reset(); // reset the form element and its fields
    fetchFiles();
  }


  return (
    <main>
      <h2>Test room ids</h2>
      <ul>
        <li>e07d9f03-e584-4e77-961d-99302cf56b0e</li>
        <li>2c06bcbb-1bfc-40f5-98b5-7f1c9e15604a</li>
      </ul>
      <hr />
      <h1>ROOM NAME: {room.roomName}</h1>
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
          files.length > 0 ? (
            files.map((file, index) => {
              return (
                <li key={index}>
                  File Number - {index+1}
                  <ul>
                    <li>name: {file.filename}</li>
                    <li>size: {file.size} bytes</li>
                    <li>uploaded at: {file.createdAt}</li>
                  </ul>  
                </li>
              )
            })
          ) : (
            <>
              <b>NO FILES in this room - </b>
              <mark>TRY uploading a file</mark>
            </>
          )
        }
      </ul>
    </main>
  );
}