import app from "./app";
import { config } from "@config/index";

const PORT = config.port || 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
