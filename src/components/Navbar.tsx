import { useState, useEffect } from 'react';
import {
  CloudSun,
  Search,
  Menu,
  X
} from 'lucide-react';
import { searchCities } from "../services/geocodingService";
import type { Location } from "../types/location";
import type { TemperatureUnit } from "../types/weather";

interface NavbarProps {
  onLocationSelect: (location: Location) => void;
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
};

const Navbar = ({ onLocationSelect, unit, onUnitChange }: NavbarProps) => {


  // Search Operation component
  const [searchQuery, setSearchQuery] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Search cities function for moblie UI
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selected, setSelected] = useState("overview");

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);

    if (value.trim().length < 2) {
        setLocations([]);
        setIsSearching(false);
        setSearchError(null);
        return;
    }

    // Clear old results while preparing the next search
    setLocations([]);
    setSearchError(null);
    setIsSearching(true);
  };

  useEffect(() => {
    const trimmedQuery: string = searchQuery.trim();

    if(trimmedQuery.length < 2){
      return;
    }

    const controller = new AbortController();

    const timeOutId = window.setTimeout(async() => {
      try{
        const results = await searchCities(
          trimmedQuery,
          controller.signal
        );

        setLocations(results);

      } catch (error) {

        if (controller.signal.aborted){
          return;
        }

        setSearchError(
          error instanceof Error
            ? error.message
            : "Unable to search for locations"
        );

      } finally {

        if(!controller.signal.aborted){
          setIsSearching(false);
        };

      }
    }, 400);

    // Cleanup: cancel the timer and previous request
    return() => {
      window.clearTimeout(timeOutId);
      controller.abort();
    };

  }, [searchQuery]);

  const handleLocationSelect = (location: Location) => {
    onLocationSelect(location);

    setSearchQuery("");
    setLocations([]);
    setSearchError(null);
    setIsSearchOpen(false);
    setIsSearchOpen(false);
  };

  // Search Result or Search Place
  const renderSearchResults = () => {
    if(searchQuery.trim().length < 2){
      return null;
    }

    return (
      <div
        className="absolute left-0 right-0 top-full z-50 mt-2
        overflow-hidden rounded-xl border border-slate-200
        bg-white shadow-lg"
        role="listbox"
        aria-label="Location suggestions"
        aria-expanded={locations.length > 0 || isSearching}
      >
        {isSearching && (
          <p className="p-3 text-xs text-slate-500">
            Searching locations...
          </p>
        )}

        {searchError && (
          <p role="alert" className="p-3 text-xs text-red-600">
            {searchError}
          </p>
        )}

        {!isSearching && !searchError && locations.length === 0 && (
          <p className="p-3 text-xs text-slate-500">
            No locations found
          </p>
        )}

        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            role="option"
            aria-selected={false}
            onClick={() => handleLocationSelect(location)}
            className="flex w-full flex-col items-start gap-1
            px-4 py-4 text-left hover:bg-slate-50"
          >
            <span className="text-sm font-medium text-slate-800">
              {location.name}
            </span>

            <span className="text-xs text-slate-500">
              {
                [location.admin1, location.country]
                  .filter(Boolean)
                  .join(", ")
              }
            </span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <CloudSun className="h-5 w-5 text-sky-700" />
          <span className="font-serif text-xl text-slate-500">
            aether
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <a 
            href="#overview"
            onClick={() => setSelected("overview")}
            className={`${selected === "overview" ? "border-b-2 border-sky-600 font-medium text-sky-700" : "text-slate-500"} py-5 text-xs font-medium hover:text-sky-700`}
          >
            Overview
          </a>

          <a 
            href="#maps"
            onClick={() => setSelected("maps")}
            className={`${selected === "maps" ? "border-b-2 border-sky-600 font-medium text-sky-700" : "text-slate-500"} py-5 text-xs font-medium hover:text-sky-700`}
          >
            Weather maps
          </a>

          <a 
            href="#saved"
            onClick={() => setSelected("saved")}
            className={`${selected === "saved" ? "border-b-2 border-sky-600 font-medium text-sky-700" : "text-slate-500"} py-5 text-xs font-medium hover:text-sky-700`}
          >
            Saved maps
          </a>
        </nav>

        {/* Search and temperatue selector */}
        <div className="flex min-w-0 items-center gap-2">

          {/* Desktop Search */}
          <div className="relative hidden w-40 sm:block lg:w-48">
            <label className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
              <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />

              <input
                type="search"
                placeholder="Search city or ZIP code"
                aria-label="Search for a city"
                className="w-full min-w-0 bg-transparent text-xs
                text-slate-700 outline-none placeholder:text-slate-400"
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
              />
            </label>

            {renderSearchResults()}
          </div>

          {/* Mobile Search icon */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search cities"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 sm:hidden"
          >
            {isSearchOpen ? (
              <X size={17} />
            ) : (
              <Search size={17} />
            )}
          </button>

          {/* Temperature Units */}
          <div className="flex shrink-0 items-center rounded-full border border-slate-200 p-0.5">
            <button
              type="button"
              onClick={() => onUnitChange('C')}
              aria-pressed={unit === 'C'}
              className={`rounded-full px-2 py-1 text-xs transition ${
                  unit === 'C'
                    ? 'bg-slate-100 font-semibold text-slate-800'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => onUnitChange('F')}
              aria-pressed={unit === 'F'}
              className={`rounded-full px-2 py-1 text-xs transition ${
                  unit === 'F'
                    ? 'bg-slate-100 font-semibold text-slate-800'
                    : 'text-slate-400 hover:text-slate-800'
                }`}
            >
              °F
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-slate-100 mb-2 bg-white px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-4 text-sm">
            <a href="#overview" onClick={() => setIsMenuOpen(false)}>
              Overview
            </a>

            <a href="#maps" onClick={() => setIsMenuOpen(false)}>
              Maps
            </a>

            <a href="#saved" onClick={() => setIsMenuOpen(false)}>
              Saved places
            </a>
          </div>
        </nav>
      )}

      {/* Mobile Search Field */}
      {isSearchOpen && (
        <div className="relative px-4 pb-3 sm:hidden">
          <input
            type="search"
            placeholder="Search city or ZIP code"
            aria-label="Search for a city"
            className="w-full rounded-full bg-slate-100 px-4 py-3
            text-sm outline-none"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          {renderSearchResults()}
        </div>
      )}
    </header>
  )
}

export default Navbar