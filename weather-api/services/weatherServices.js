import axios from "axios";
import dotenv from "dotenv";
import { pool } from "../config/db.js";

dotenv.config();

const BASE_URL = "https://api.openweathermap.org/data/2.5";

 export async function getTemp(city) {


    const result = await pool.query(
        "SELECT temp,created_at FROM weather WHERE city = $1 ORDER BY created_at DESC LIMIT 1 ",
        [city]
      
    )

    if(result.rows.length > 0) {
        const lastEntry = result.rows[0];
        const lastTime = new Date(lastEntry.created_at);
        const now = new Date();
        const diffMinutes = (now - lastTime) / (1000 * 60);

        if(diffMinutes < 10) {
            return lastEntry.temp;
        }
    }q


    const res = await axios.get(`${BASE_URL}/weather`,{
        params: {
            q: city,
            appid: process.env.WEATHER_API_KEY,
            units: "metric"
        }
    });

  const temp = res.data.main.temp;
  await pool.query(
    "INSERT INTO weather (\"city\", temp) VALUES ($1, $2)",
    [city, temp]
  );
    return temp;

}

export async function getForecast(city) {

     const res = await axios.get(`${BASE_URL}/forecast`,{
        params: {
            q: city,
            appid: process.env.WEATHER_API_KEY,
            units: "metric"
        }
    });

    return res.data
}



