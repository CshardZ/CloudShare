import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000/api/files";

export default function HomePage() {
  const [files, setFiles] = useState([]);

  async function fetchFiles() {
    const res = await fetch(`${API_BASE}/list/`);
    const data = await res.json();
    setFiles(Array.isArray(data) ? data : data.files || []);
  }

  useEffect(() => {
    fetchFiles();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });

    e.target.reset();
    fetchFiles();
  }

  return (
    <main>
      <h1>Home Page</h1>

      <form onSubmit={handleSubmit}>
        <input type="file" name="uploaded_file" />
        <button type="submit">Upload</button>
      </form>

      <h2>Uploaded Files</h2>
      <ul>
        {files.map((file, i) => (
          <li key={file.id || file.object_key || i}>
            {file.original_name || file.filename || file.object_key}
          </li>
        ))}
      </ul>
    </main>
  );
}