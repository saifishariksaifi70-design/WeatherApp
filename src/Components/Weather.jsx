
import React, { useState } from 'react'
import { FaCloudRain, FaSearch, FaSun, FaWind, } from "react-icons/fa";
import { FaDroplet, FaGlassWater } from "react-icons/fa6"
import axios from "axios"

const Weather = () => {

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const [suggest , setSuggest] = useState([]);
    const [city, setCity] = useState("");
    const [weatherData, setWeatherData] = useState(null);

    const handlesearchChange = (e) => {
        const value = e.target.value;
        setCity(value);
       
    }

    const getWeatherData = async(cityName = city) =>{
       
    
  

        try{
            const response = await axios.get(
               `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
            );
            setWeatherData(response.data);
            console.log(response.data)
            }catch(error){
                alert("Not valid")
            }

    }

    const getWeatherIcon = (main) => {
        switch(main){
         case "Clear" :
            return <FaSun size={80} strokeWidth={1.5} />
         case "Clouds":
            return <FaCloudRain size={80} strokeWidth={1.5} />
         case "Rain":
         case "Drizzle":
            return <FaCloudRain size={80} strokeWidth={1.5} />
         case "Snow":
            return <FaCloudRain size={80} className='rotate-45' strokeWidth={1.5} />
         case "Thunderstorm":
            return <FaCloudRain size={80} className='animate-pulse' strokeWidth={1.5} />
         case "Mist":
         case "Fog":
            return <FaWind size={80} strokeWidth={1.5} />
         default:
            return <FaCloudRain size={80} strokeWidth={1.5} />                             
        }
    }
  return (
    <div className='relative flex justify-center items-center px-4 min-h-screen
    bg-gradient-to-r from-sky-500 bg-purple-400 to-blue-500 '>
        <div className='max-w-5xl w-full shadow-2xl p-8 backdrop-blur-sm
        rounded-2xl space-y-6 border-white/20'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-4 relative'>
                <h1 className='font-bold text-4xl text-white/40 tracking-wide '>WeatherNow</h1>
                <div className='w-full md:w-auto relative'>
                    <div className='flex items-center space-x-3'>
                <input type="text" placeholder='Enter Your City' 
                value={city}
                onChange={handlesearchChange}
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        getWeatherData();
                    }
                }}
                className='px-4 py-2 w-full
                bg-white/20 placeholder-gray-700 text-black border-2 border-gray-700 rounded-2xl
                focus:outline-none focus:ring-1 focus:ring-blue-800' 
                />
                <button className='cursor-pointer'
                onClick={()=>getWeatherData()}>
                    <FaSearch size={28} className='text-gray-700'/>
                </button>
                
                </div>
              {suggest.length > 0 && 
                <ul className='absolute z-10 w-full bg-white text-black mt-2 rounded-2xl
                overflow-hidden shadow-md max-h-48 overflow-y-auto'>
                    {suggest.map((s,index) => (
                        <li key={index} 
                        className='px-4 py-2 hover:bg-purple-100 cursor-pointer'>
                            {s}
                        </li>
                    ))}
                    </ul>
                    }
                    </div>
                </div>
                {weatherData && (
                    <div className='flex flex-col md:flex-row justify-between items-center backdrop-blur-sm 
                rounded-2xl p-6 shadow-xl  space-y-4 md:space-y-0'>
                    <div className='space-y-2 text-center md:text-left'>
                        <div className='flex items-start justify-center md:justify-start space-x-2'>
                            <h2 className='text-7xl md:text-8xl text-white font-bold'>
                                {weatherData?.main?.temp}
                            </h2>
                            <span className='text-3xl md:text-5xl text-white'>°c</span>
                        </div>
                        <h3 className='text-white text-xl md:text-2xl font-medium'>
                            {weatherData?.name} {weatherData?.sys?.country}
                        </h3>
                        <h4 className='text-white text-lg md:text-xl capitalize'>
                            {weatherData?.weather?.[0]?.description}
                        </h4>

                    </div>
                    <div className='text-white'>
                        {getWeatherIcon(weatherData?.weather?.[0]?.main)}
                    </div>

                </div>
                )}

             {weatherData && (
                   <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-white'>
                    <WeatherBox icon={<FaDroplet size={32} />} tittle={"Humadity"} value={`${weatherData?.main?.humidity}%`} />
                    <WeatherBox icon={<FaGlassWater size={32} />} tittle={"pressure"}  value={`${weatherData?.main?.pressure} pHa`}  />
                    <WeatherBox icon={<FaWind size={32} />} tittle={"Speed"} value={`${weatherData?.wind?.speed} km/h`}  />
                    <WeatherBox icon={<FaSun size={32} />} tittle={"FeelsLike"} value={`${weatherData?.main?.feels_like}°C`} />

                </div>
             )}

        </div>

        
    </div>
  )
}

const WeatherBox = ({icon, tittle, value }) => {

    return(
        <div className='backdrop-blur-sm rounded-2xl p-4 shadow-xl flex flex-col items-center
        space-y-2 border border-white/20 hover:scale-105 transition-transform'>
            <div className='text-white'>{icon}</div>
            <div className='text-lg font-semibold'>{tittle}</div>
            <div className='text-xl font-bold'>{value}</div>
        </div>
    )

}

export default Weather