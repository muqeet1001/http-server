async function getCoordinates(city) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)

    if (!response.ok) {
        throw new Error("Request Failed")
    }
    const data = await response.json()

    if (!data.results) {
        throw new Error("City not Found")
    }
    return {
        name: data.results[0].name,
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude
    }

}

async function getWeather(obj) {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${obj.latitude}&longitude=${obj.longitude}&current=temperature_2m`)

    if (!response.ok) {
        throw new Error("Request Failed")
    }
    const data = await response.json()
    return data.current.temperature_2m
}

async function getCityWeather(city) {
    const coords = await getCoordinates(city)
    const temperature = await getWeather(coords)
    return {
        name: coords.name,
        temperature
    }
}

async function main(city) {
    try {
        const result = await showWeather(city)
        console.log(result);
    }
    catch (err) {
        console.log(err.message);
    }
}
async function showWeather(cities) {
    const promises = cities.map(city => getCityWeather(city))
    const result = await Promise.any(promises)
    console.log(result)

}

const cities = ["Patna", "Delhi", "Muqeet"]
main(cities)