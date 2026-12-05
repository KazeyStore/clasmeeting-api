
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Sajikan file website dari folder utama
app.use(express.static(__dirname));

// Halaman utama Class Meeting
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Endpoint pemeriksaan API
app.get("/status", (req, res) => {
  res.json({
    sukses: true,
    pesan: "API CLASS MEETING AKTIF!"
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server Class Meeting aktif!");
});
