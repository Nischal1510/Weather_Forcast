import weather from 'weather-js';
import express from 'express';
const app = express();
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.get('/:city', (req, res) => {
    const { city } = req.params;
    weather.find({ search: city, degreeType: 'F' }, function (err, result) {
        if (err) {
            console.log(err);
            return res.send('Something went wrong!');
        }

        if (result && result.length > 0) {
            const place = result[0].location.name;
            const temp = result[0].current.temperature;
            const desc = result[0].current.skytext.toLowerCase();
            const humid = result[0].current.humidity;
            const speed = result[0].current.windspeed;
            const image = result[0].current.imageUrl;
            // Render after getting data
            res.render('app', {
                city: place,
                temperature: temp,
                description: desc,
                humidity: humid,
                havagati: speed,
                img:image
            });
        } else {
            res.send('No weather data found.');
        }
    });
});



app.listen(3000, () => {
    console.log("Listening Port 3000: ")
})

