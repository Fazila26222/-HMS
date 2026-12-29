import { useState, useEffect } from "react";
import { Link } from "react-router";
import Data from "../JSON/Dashbord.json";
import StatCard from "../components/StatCard";
import TodayAppoiment from "../components/TodayAppoiment";
import BedOccup from "../components/BedOccup";
import MedStock from "../components/MedStock";
import YearIncomeChart from "../components/YearIncomeChart";
import MonthIncomeChart from "../components/MonthIncomeChart";
import RecentActivity from "../components/RecentActivity";
import StaffAttendance from "../components/StaffAttendance";
import IncomeByModule from "../components/IncomeByModule";

const GROUPS = ["B+", "A+", "AB-", "AB+", "O-", "A-", "B-", "O+"];

function BloodBankCard() {
  const [bags, setBags] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/bbBags")
      .then((res) => res.json())
      .then((data) => setBags(Array.isArray(data) ? data : []))
      .catch(() => console.log("Data server is not running"));
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="flex justify-between mb-4">
        <h3 className="text-sm text-gray-600">BLOOD BANK</h3>
        <Link to="/bloodbank" className="text-sm text-blue-600">Inventory</Link>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {GROUPS.map((g) => (
          <div key={g} className="border border-gray-200 rounded text-center py-2 bg-gray-50">
            <p className="text-xs">{g}</p>
            <p className="font-bold">{bags.filter((b) => b.group === g).length}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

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
        <TodayAppoiment data={Data.secondCard[0]} />
        <BedOccup data={Data.secondCard[1]} />
        <MedStock data={Data.secondCard[2]} />
        <BloodBankCard />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <YearIncomeChart data={Data.yearIncomeData} />
        <MonthIncomeChart data={Data.IncomeModuleData} />
      </div>
      <div className="lg:col-span-2">
        <RecentActivity data={Data.recentActivityData} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <StaffAttendance data={Data.SAData} />
        <IncomeByModule data={Data.IncomeModuleData} />
      </div>
    </div>
  );
}