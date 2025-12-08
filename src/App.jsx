
import { useEffect,useRef,useState } from 'react'
import './index.css'
import WeatherCard from './WeatherCard'
import axios from 'axios'

function App() {

  const [location, setLocation] = useState("")
  const[data,setData] = useState(null)

  const cityInput = useRef()

  const getWeather = async ()=> {
    try{
      const API = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=295d85be12b4c362282d5e321ab8b2df&units=metric`
      if(!location) return
     
      const res = await axios.get(API)
      setData(res.data)
    } catch (error) {
      console.log("axios error",error)
    }
  }
  useEffect(()=> {
    getWeather()
  },[location])

  const getInputValue = ()=> {
    setLocation(cityInput.current.value)
  }

  
  return (
    <>
    <h1 className='text-white font-bold text-lg'>Weather App</h1>
    <div className='mb-1'><input ref={cityInput} placeholder='Enter a city...' type="text" className='border p-1 bg-white text-center outline-0'/><button 
    onClick={getInputValue} className='bg-white px-2 py-1 hover:bg-black hover:text-white cursor-pointer'>Get</button></div>
    <WeatherCard data = {data}/>
    </>
  )
}

export default App
