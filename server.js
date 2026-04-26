const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "data.json";

function readData(){
  if(!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE));
}

function writeData(data){
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

app.post("/add", (req, res) => {
  let data = readData();

  data.push(req.body);

  writeData(data);

  res.json({success:true});
});

app.get("/stats", (req, res) => {
  res.json(readData());
});

app.listen(process.env.PORT || 3000);