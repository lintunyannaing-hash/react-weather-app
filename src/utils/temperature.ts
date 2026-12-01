import type { TemperatureUnit } from "../types/weather";

export const convertTemperature = (
    celsius: number,
    unit: TemperatureUnit,
): number => {
    if (unit === 'F') {
        return (celsius * 9) / 5 + 32;
    }

    return celsius;
};

export const formatTemperature = (
    celsius: number,
    unit: TemperatureUnit
): string => {
    return `${Math.round(convertTemperature(celsius, unit))}°${unit}`
}