
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let pendaftar = [];

app.get("/", (req, res) => {
  res.send("API CLASS MEETING AKTIF!");
});

app.post("/daftar", (req, res) => {
  const data = req.body;

  if (!data.nama || !data.kelas || !data.lomba) {
    return res.status(400).json({
      sukses: false,
      pesan: "Data belum lengkap"
    });
  }

  pendaftar.push({
    id: Date.now(),
    ...data,
    status: "Menunggu"
  });

  res.json({
    sukses: true,
    pesan: "Pendaftaran berhasil!"
  });
});

app.get("/pendaftar", (req, res) => {
  res.json(pendaftar);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server Class Meeting aktif!");
});
