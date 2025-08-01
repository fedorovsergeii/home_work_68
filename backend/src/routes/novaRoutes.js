import express from "express";
import dotenv from "dotenv";

const novaRoutes = express.Router();
dotenv.config();

const API_KEY = process.env.API_KEY;

novaRoutes.get("/address", async (req, res) => {
  try {
    fetch('https://api.novaposhta.ua/v2.0/json/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apiKey: API_KEY,
        modelName: 'Address',
        calledMethod: 'getCities',
        methodProperties: {}
      })
    })
      .then(res => res.json())
      .then(data => {
        res.status(200).json(data);
      });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


novaRoutes.get("/branch:city", async (req, res) => {
  const city = req.params.city;

  try {
    fetch('https://api.novaposhta.ua/v2.0/json/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apiKey: API_KEY,
        modelName: 'Address',
        calledMethod: 'getWarehouses',
        methodProperties: { CityRef: city }
      })
    })
      .then(res => res.json())
      .then(data => {
        res.status(200).json(data);
      });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default novaRoutes;