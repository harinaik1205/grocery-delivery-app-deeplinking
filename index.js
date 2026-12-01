const express = require("express");
const path = require("path");
const { assetLinks } = require("./assetLinks");
const app = express();

app.get("/.well-known/assetlinks.json", (req, res) => {
  res.status(200).type("application/json").send(JSON.stringify(assetLinks));
});

app.get("/", (req, res) => {
  res.send(`<div style="flex:1,justify-content:center, align-items:center, flex-direction:column, background-color:#A82A12;">
    <h1 style="color:white;">Zesta</h1>
    <p style="color:white;">Food & groceries, one app</p>
  </div>`);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server listening at: ", `http://localhost:${3000}`);
});
