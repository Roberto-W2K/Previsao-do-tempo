document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const cityname = document.querySelector('#city_name').value;

    if (!cityname) {
    document.querySelector('#weather').classList.remove('show');
    alert('Precisa digitar uma cidade...');
    return;
}

    const apiKey = '8a60b2de14f7a17c7a11706b2cfcd87c';
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cityname)}&appid=${apiKey}&units=metric&lang=pt_br`;

    const results = await fetch(apiurl);
    const json = await results.json();

    if (json.cod === 200) {
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            description: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            windSpeed: json.wind.speed,
            humidity: json.main.humidity,
        })
    } else {
        document.querySelector('#weather').classList.remove('show');
        showAlert(`
         Cidade não encontrada...

        <img src="src/images/undraw_raining_j24q.png"/>
        `);
    }

});

function showInfo(json) {
    showAlert('');

    document.querySelector('#weather').classList.add('show');

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;

    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')} <sup>ºC</sup>`;
    document.querySelector('#temp_description').innerHTML = json.description;
    document.querySelector('#temp_max').innerHTML = `Máx: ${json.tempMax.toFixed(1).toString().replace('.', ',')} <sup>ºC</sup>`;
    document.querySelector('#temp_min').innerHTML = `Min: ${json.tempMin.toFixed(1).toString().replace('.', ',')} <sup>ºC</sup>`;
    document.querySelector('#humidity').innerHTML = `Humidade: ${json.humidity}%`;
    document.querySelector('#wind').innerHTML = `Vento: ${json.windSpeed.toFixed(1)} km/h`;
    
    document.querySelector('#temp_img').setAttribute('src', `http://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
}

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}