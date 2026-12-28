import Greeting from "@/app/components/dashboard/greeting";
import Overview from "@/app/components/dashboard/overview";
import MyDay from "@/app/components/dashboard/my-day";
import Habits from "@/app/components/dashboard/habits";

export default function Main() {
  return (
      <main className="min-h-screen">
          <Greeting />

          <Overview />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
              <MyDay />
              <Habits />
          </div>
      </main>
  )
}