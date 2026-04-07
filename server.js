const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("JaxBlox Revival Running");
});

app.post("/login", (req, res) => {
  res.json({
    success: true,
    token: "test-token"
  });
});

app.get("/join-game", (req, res) => {
  res.json({
    ip: "127.0.0.1",
    port: 53640
  });
});

app.get("/asset", (req, res) => {
  res.send("game data here");
});

app.listen(3000, () => console.log("Server running"));
