VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 4,
    speed: 800,
    scale: 1.03,
    glare: true,
    "max-glare": 0.5,
});

let weather = {
    apiKey: "f5fbd128d9ae4d2aaea140756251003",
    fetchWeather: function(city) {
        fetch("https://api.weatherapi.com/v1/current.json?key=" + this.apiKey + "&q=" + city)
            .then((response) => {
                if (!response.ok) {
                    alert("Invalid location");
                    throw new Error("Invalid location");
                }
                return response.json();
            })
            .then((data) => this.displayWeather(data))
            .catch((error) => {
                console.error("Error fetching weather data:", error);
            });
    },
    displayWeather: function(data) {
        const { name, region, country } = data.location;
        const { temp_c, humidity } = data.current;
        const { text, icon } = data.current.condition;
        const { wind_kph } = data.current;

        document.querySelector(".city").innerText = "Weather in " + name + ", " + region + ", " + country;
        document.querySelector(".icon").src = icon;
        document.querySelector(".description").innerText = text;
        document.querySelector(".temp").innerText = temp_c + "°C";
        document.querySelector(".humidity").innerText = "Humidity: " + humidity + "%";
        document.querySelector(".wind").innerText = "Wind speed: " + wind_kph + " km/h";
        document.querySelector(".weather").classList.remove("loading");

        switch (text) {
            case 'Mist':
                document.body.style.backgroundImage = "url('static/css/mistbg.jpg')";
                break;
            case 'Partly Cloudy':
            case 'Partly cloudy':
                document.body.style.backgroundImage = "url('static/css/partcloudybg2.jpg')";
                break;
            case 'Cloudy':
                document.body.style.backgroundImage = "url('static/css/cloudybg.jpg')";
                break;
            case 'Clear':
                document.body.style.backgroundImage = "url('static/css/clearbg2.jpg')";
                break;
            case 'Rain':
                document.body.style.backgroundImage = "url('static/css/rainbg.jpg')";
                break;
            case 'Snow':
            case 'Moderate snow':
                document.body.style.backgroundImage = "url('static/css/snowbg.jpg')";
                break;
            case 'Sunny':
                document.body.style.backgroundImage = "url('static/css/sunnybg.jpg')";
                break;
            case 'Light rain':
            case 'Light rain shower':
            case 'Moderate rain':
            case 'Moderate rain at times':
            case 'Moderate or heavy rain shower':
                document.body.style.backgroundImage = "url('static/css/lrainbg.jpg')";
                break;
            case 'Heavy rain at times':
                document.body.style.backgroundImage = "url('static/css/hrain.jpg')";
                break;
            case 'Patchy rain possible':
            case 'Patchy rain nearby':
            case 'Patchy light rain with thunder':
                document.body.style.backgroundImage = "url('static/css/rainbg.jpg')";
                break;
            case 'Moderate or heavy rain with thunder':
                document.body.style.backgroundImage = "url('static/css/lightningbg.jpg')";
                break;
            case 'Patchy light snow in area with thunder':
                document.body.style.backgroundImage = "url('static/css/snowbg.jpg')";
                break;
            case 'Light sleet':
                document.body.style.backgroundImage = "url('static/css/lightsleet.jpg')";
                break;
            case 'Overcast':
                document.body.style.backgroundImage = "url('static/css/overcastbg.jpg')";
                break;
            case 'Fog':
                document.body.style.backgroundImage = "url('static/css/fog.jpg')";
                break;
            default:
                document.body.style.backgroundImage = "url('static/css/na.jpg')";
                break;
        }
    },
    search: function() {
        this.fetchWeather(document.querySelector(".search-bar").value);
    },
};

document.querySelector(".search button").addEventListener("click", function() {
    weather.search();
});

document.querySelector(".search-bar").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        weather.search();
    }
});

weather.fetchWeather("Hyderabad");