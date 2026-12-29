async function loadHome(params) {
    const [Weather,news] = Promise.all(getWeather(),getNews())
    console.log(Weather,news)
    
}