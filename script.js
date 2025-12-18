const apiKey="e1ee5546ef1c95b47443f9773a300386";
function getWeather()
{
    const city=document.getElementById("city").value;
    if(city==="")
    {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
       .then(Response => Response.json())
       .then(data => {
           document.getElementById("cityName").innerText=data.name;
           document.getElementById("temp").innerText="Temperature: "+ data.main.temp+"°C";
           document.getElementById("condition").innerText="condition: "+data.weather[0].main;
           document.getElementById("humidity").innerText="Humidity: "+data.main.humidity + "%";
           document.getElementById("wind").innerText="Wind Speed: "+data.wind.speed+"km/h";
        })
        .catch(error => {
            alert("City not found");
        });
    }    
        document.getElementById("city").addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                getWeather();
            }
        });

