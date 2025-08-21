// import React, { useState, useEffect } from 'react'

// const App = () => {
//     const [users, setUsers] = useState([])

//     const fetchData = async () => {
//         const res = await fetch('https://api.escuelajs.co/api/v1/users', { method: 'GET' })
//         const data = await res.json();
//         setUsers(data)
//     }

//     useEffect(() => {
//         fetchData()
//     }, [])

//     return (
//         <div>
//             {(users && users.length > 0) ? users.map((user) => {
//                 return (
//                     <div key={user.id}>
//                         <h2>{user.name}</h2>
//                         <p>{user.email}</p>
//                         <p>{user.phone}</p>
//                         <br />
//                         <br />
//                     </div>
//                 )
//             }) : 'No users'}
//         </div>
//     )
// }

// export default App
import { useState, useEffect } from 'react'



export default function App() {

    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState("");
    const [units, setUnits] = useState("standard");
    const [error, setError] = useState(null);

    const apiKey = "ca433c7d2c685501c0570615a40ebbcd";

    const fetchWeatherData = async () => {

        if (!city.trim()) {
            setError(" Please enter a city name!");
            setWeather(null);
            return;
        }

        try {
            const fetchData = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${units}`)

            // if (!fetchData.ok) throw new Error(" City not found!");

            const data = await fetchData.json()
            setWeather(data)
            setError(null);
        } catch (error) {
            setError(error.message);
            setWeather(null);
        }

    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
            <h1 className="text-2xl font-bold mb-4">🌤 Weather App</h1>

            {/* Input + Button */}
            <div className="flex flex-col gap-2 mb-4">
                <div className='flex items-center gap-2'>
                    <input onChange={(e) => setCity(e.target.value)} value={city} type="text" placeholder="Enter city name" className="px-3 py-2 border rounded-lg" />
                    <select onChange={(e) => setUnits(e.target.value)} className="px-2 py-2 w-40 border rounded-lg cursor-pointer" >
                        <option value="standard">Kelvin</option>
                        <option value="metric">Celsius (°C)</option>
                        <option value="imperial">Fahrenheit (°F)</option>
                    </select>
                </div>
                <button onClick={fetchWeatherData} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer">Get Weather</button>
            </div>

            {/* Show result */}
            {error && <p className="text-red-500">{error}</p>}

            {weather &&
                <div className="bg-white shadow-md rounded-lg p-4 w-64">
                    <h2 className="text-xl font-bold">{weather.name},{weather.sys.country}</h2>
                    <p>🌡 Temperature: {weather.main.temp} {units === "metric" ? "°C" : units === "imperial" ? "°F" : "K"}</p>
                    <p>⛅ Condition: {weather.weather[0].description}</p>
                    <p>💧 Humidity: {weather.main.humidity}%</p>
                </div>
            }

        </div>
    );
}
