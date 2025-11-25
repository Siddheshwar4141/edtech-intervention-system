const express = require("express");
const cors = require("cors");
require("dotenv").config();

const checkinRoutes = require("./routes/checkinRoutes");
const interventionRoutes = require("./routes/interventionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Alcovia Intervention Engine API running" });
});

app.use("/", checkinRoutes);
app.use("/", interventionRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
