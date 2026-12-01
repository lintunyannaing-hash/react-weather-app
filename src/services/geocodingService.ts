import type { Location } from "../types/location";

const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";

// Describe the structure of the API response
interface GeocodingResponse {
    results?: Location[];
}

export const searchCities = async(
    cityName: string,
    signal?: AbortSignal,
): Promise<Location[]> => {

    if(!cityName.trim()){
        return[];
    };

    const params = new URLSearchParams({
        name: cityName.trim(),
        count: "5",
        language: "en",
        format: "json",
    });

    const response = await fetch(
        `${GEOCODING_API_URL}?${params.toString()}`,
        {signal}
    );

    if(!response.ok){
        throw new Error(
            `GeoCoding API error: ${response.status} ${response.statusText}`
        );
    }

    const data: GeocodingResponse = await response.json();

    return data.results ?? [];
}