import Data from "../JSON/Dashbord.json"
import StatCard from "../components/StatCard";
import TodayAppoiment from "../components/TodayAppoiment";
import BedOccup from "../components/BedOccup";
import MedStock from "../components/MedStock"
import BloodBank from "../components/BloodBank"
import YearIncomeChart from "../components/YearIncomeChart";
import MonthIncomeChart from "../components/MonthIncomeChart";
import RecentActivity from "../components/RecentActivity";
import StaffAttendance from "../components/StaffAttendance";
import IncomeByModule from "../components/IncomeByModule";
export default function Dashbord() {
  return (
    <div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Data.cards.map((card) => (
        <StatCard
          key={card.id}
          titel={card.titel}
          number={card.number}
          description={card.description}
          chartColor={card.chartColor}
          chartData={card.chartData}
        />
      ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <TodayAppoiment data={Data.secondCard[0]}/>
        <BedOccup data={Data.secondCard[1]}/>
        <MedStock data ={Data.secondCard[2]}/>
        <BloodBank data={Data.secondCard[3]}/>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <YearIncomeChart 
        data={Data.yearIncomeData}
        />
        <MonthIncomeChart 
        data={Data.IncomeModuleData}
        />
      </div>
      <div className="lg:col-span-2">
        <RecentActivity 
        data = {Data.recentActivityData}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <StaffAttendance 
        data= {Data.SAData}
        />
        < IncomeByModule 
        data= {Data.IncomeModuleData}
        />
      </div>
    </div>
  );
}
