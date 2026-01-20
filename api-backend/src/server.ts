import app from "./app";
import dotenv from "dotenv";

const PORT = process.env.PORT || 3001;


app.listen(PORT, () => {
    console.log(`Welcome Server is running at http://localhost:${PORT}`);
});

