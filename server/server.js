const express = require("express");
const cors = require("cors");
const uploadRoute = require("./routes/upload");

const app = express();
app.use(cors());

app.use("/upload", uploadRoute);

app.listen(8080, () => {
  console.log("Server running on http://localhost:8080");
});
