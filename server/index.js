const express = require("express");
const cors = require("cors");
const path = require("path");
const lookupRouter = require("./routes/lookup");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/lookup", lookupRouter);

// Serve built client in production
const clientDist = path.join(__dirname, "../client/dist");
app.use(express.static(clientDist));
app.get("*", (req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Domain Whisperer API running on http://localhost:${PORT}`);
});
