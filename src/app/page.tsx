import WeatherCard from "@/components/WeatherCard";
import WindCard from "@/components/WindCard";
import RecentFlights from "@/components/RecentFlights";

export default function Home() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">SkyTrack Cililin</h1>
        <p className="mt-1 text-muted">
          Sistem pemantauan cuaca dan manajemen penerbangan paralayang & gantole
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeatherCard />
        <WindCard />
      </div>

      <RecentFlights />
    </div>
  );
}
