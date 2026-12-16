import "dotenv/config";
import app from "./app.js";


const PORT = process.env.NODE_DEVELOPMENT_PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});