export default function HomePage() {
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch("http://localhost:8000/api/demo/s3-upload", { // upload to s3 object storage
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data.message);
        alert("Upload complete", data);
      })
      .catch((err) => {
        console.error("Upload failed:", err);
      });
  }

  return (
    <>
      <h1>Home Page</h1>
      <h3>Choose and upload a file!</h3>
      <form onSubmit={handleSubmit}>
        <input className="appearance-auto" type="file" name="uploaded_file" id="uploaded_file" />
        <button type="submit">Upload</button>
      </form>
    </>
  );
}