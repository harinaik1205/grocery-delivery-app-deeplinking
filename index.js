const express = require("express");
const path = require("path");
const { assetLinks } = require("./assetLinks");
const app = express();

app.get("/.well-known/assetlinks.json", (req, res) => {
  res.status(200).type("application/json").send(JSON.stringify(assetLinks));
});

app.get("/share=cart/:cartId", (req, res) => {
  res.redirect(`https://play.google.com/store/apps`);
});

app.get("/products/:productId", (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Zesta</title>
    <style>
      body { margin: 0; }
      .hero {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: #A82A12;
        color: white;
        font-family: sans-serif;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <h1>Zesta</h1>
      <p>Food &amp; groceries, one app</p>
    </div>
  </body>
</html>`);
});

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Zesta</title>
    <style>
      body { margin: 0; }
      .hero {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background-color: #A82A12;
        color: white;
        font-family: sans-serif;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <h1>Zesta</h1>
      <p>Food &amp; groceries, one app</p>
    </div>
  </body>
</html>`);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server listening at: ", `http://localhost:${3000}`);
});
