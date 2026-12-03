
const WeatherLoading = () => {
    return (
        <div
            role="status"
            aria-label="Loading weather data"
            aria-busy="true"
            className="animate-pulse motion-reduce:animate-none space-y-6"
        >
            {/* Current weather skeleton */}
            <div className="rounded-2xl bg-white p-6 shadow-sm space-y-6">
                <div className="h-4 w-36 rounded bg-slate-200" />

                <div className="flex items-center gap-6">
                    <div className="h-20 w-20 rounded-full bg-slate-200" />

                    <div className="flex-1 space-y-3">
                        <div className="h-8 w-32 rounded bg-slate-200" />
                        <div className="h-4 w-40 rounded bg-slate-200" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div
                        key={index}
                        className="h-16 rounded-xl bg-slate-100"
                        />
                    ))}
                </div>
            </div>

            {/* Hourly forecast skeleton */}
            <div className="rounded-2xl bg-white p-6 shadow-sm space-y-4">
                <div className="h-5 w-40 rounded bg-slate-200" />

                <div className="flex gap-4 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                        key={index}
                        className="h-24 min-w-20 flex-1 rounded-xl bg-slate-100"
                        />
                    ))}
                </div>
            </div>

            {/* Weekly forecast and weather details skeleton */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="h-72 rounded-2xl bg-white p-6 shadow-sm lg:col-span-5" />

                <div className="h-72 rounded-2xl bg-white p-6 shadow-sm lg:col-span-7" />
            </div>

            <span className="sr-only">
                Loading weather data, please wait...
            </span>
        </div>
    );
    };

    export default WeatherLoading;
