import { useState } from "react";
import type { Location } from "./types/location";
import CurrentWeather from "./components/CurrentWeather";
import Footer from "./components/Footer";
import HourlyForecast from "./components/HourlyForecast";
import Navbar from "./components/Navbar";
import WeatherDetails from "./components/WeatherDetails";
import WeeklyForecast from "./components/WeeklyForecast";

import { useWeather } from "./hooks/useWeather";
import { useAirQuality } from "./hooks/useAirQuality";

import type { TemperatureUnit } from "./types/weather";

// Default location for San Franciso
const DEFAULT_LATITUDE = 37.7749;
const DEFAULT_LONGITUDE = -122.4149;

const App = () => {

  // Temperature Unit
  const [unit, setUnit] = useState<TemperatureUnit>('C');

  // Selected Location form Search Input
  const [selectedLocation, setSelectedLocation] = useState<Location>({
    id: 0,
    name: "San Francisco",
    latitude: DEFAULT_LATITUDE,
    longitude: DEFAULT_LONGITUDE,
    country: "United States",
  });

  // Weather State
  const { data, isLoading, error } = useWeather(
    selectedLocation.latitude,
    selectedLocation.longitude,
  );

  // Air quality state
  const {
      data: airQualityData,
      isLoading: isAirQualityLoading,
      error: airQualityError,
  } = useAirQuality(selectedLocation.latitude, selectedLocation.longitude);


  // Format time for content above the Footer
  const formatApiTime = (apiTime: string): string => {
    const [datePart, timePart] = apiTime.split("T");

    const [year, month, day] = datePart.split("-").map(Number);
    const [hours, minutes] = timePart.split(":").map(Number);

    // Create a date using UTC to preserve the API's local clock time.
    const date = new Date(Date.UTC(year, month - 1, day, hours, minutes));

    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }).format(date);
  };

  const updatedTime = data
    ? formatApiTime(data.current.time)
    : "--";

  return (
    <div className="min-h-screen bg-[#f5f7f8]">
      <Navbar 
        onLocationSelect={setSelectedLocation} 
        unit={unit}
        onUnitChange={setUnit}
      />
      <main id="overview" className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        
        {isLoading && (
          <p className="py-10 text-center text-sm text-slate-500">
            Loading weather data...
          </p>
        )}

        {isAirQualityLoading && (
          <p className="py-15 text-center text-sm text-slate-500">
            Loading Air Quality data...
          </p>
        )}

        {error && (
          <p role="alert" className="py-10 text-center text-sm text-red-600">
            Unable to load weather data: {error}
          </p>
        )}

        {airQualityError && (
          <p role="alert" className="'py-10 text-center text-sm text-red-600">
            Unable to load Air Quality data: {airQualityError}
          </p>
        )}

        {data && <CurrentWeather weather={data} location={selectedLocation} unit={unit}/>}

        {data && <HourlyForecast weather={data} unit={unit}/>}
        {/* Weekly forecast + Weather details */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

          <div className="lg:col-span-5">
            {data && <WeeklyForecast weather={data} unit={unit}/>}
          </div>

          <div className="lg:col-span-7">
            {data && <WeatherDetails weather={data} airQuality={airQualityData} unit={unit}/>}
          </div>
          
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[10px] text-slate-500 font-medium">
            Weather for the way you live. Forecast data from Open-Meteo.
          </p>

          <p className="text-[10px] text-slate-500 font-medium">
            All time in {data?.timezone_abbreviation} . Updated at {updatedTime}
          </p>
        </div>
      </main>
      <Footer />                           
    </div>
  )
}

export default App