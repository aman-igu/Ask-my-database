require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const queryRoute = require("./routes/query");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api", queryRoute);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`NL-to-SQL agent running at http://localhost:${PORT}`);
});
