import express, { Router } from 'express';
import { getTemp, getForecast } from '../services/weatherServices.js';

const router =  express.Router();

router.post('/cities', async (req, res) => {

    try {
           const cities = req.body;
 
        const results = await Promise.all(
            cities.map(async (city) => {
                return {
                    city,
                    temp: await getTemp(city)
                };
            })
        );


        const temps = results.map(result => result.temp);
        const avgTemp = temps.reduce((acc, temp) => acc + temp, 0) / temps.length;

        const hightest = results.reduce((prev, current) => (prev.temp > current.temp) ? prev : current);
        const lowest = results.reduce((prev, current) => (prev.temp < current.temp) ? prev : current);
        const hotCities = results.filter(r => r.temp > 30).map(r => r.city);

        
    res.json({ results, avgTemp, hightest, lowest, hotCities });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

});

router.get('/forecast/:city', async (req, res) => {

    try {
        const city  = req.params.city;
        const current = await getTemp(city);
        const forecast = await getForecast(city);
      
        const temps = forecast.list.map(item => item.main.temp);
    
        res.json({
            city: city,
            currentTemp: current,
            minForecast: Math.min(...temps),
            maxForecast: Math.max(...temps),
            warning:current > 30 ? "Heatwave Warning" : "No Heatwave Warning"
    });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

})


export default router