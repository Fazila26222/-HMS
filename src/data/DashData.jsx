import { faBed, faCapsules, faDroplet, faFileInvoice, faFlask, faMoneyBill, faStethoscope, faXRay } from "@fortawesome/free-solid-svg-icons";

{
  /* dashbord card */
}
const cards = [
  {
    id: 1,
    titel: "TOTAL REVENUE - MTD",
    number: "$ 40,014",
    description:"0% vs last month",
    chartColor: "#93c5fd",
    chartData: [
      {value:10},
      {value:15},
      {value:12},
      {value:20},
      {value:25},
    ]
  },
  {
    id: 2,
   titel: "BED OCCUPANCY",
    number: "67%",
    description:"36 of 54 occupied",
    chartColor: "#93c5fd",
    chartData: [
      {value:10},
      {value:14},
      {value:11},
      {value:18},
      {value:20},
    ]
  },
  {
    id: 3,
    titel: "TODAY'S APPOINTMENTS",
    number: "1",
    description:"1 Confirmed - 0 Pending",
    chartColor: "#93c5fd",
    chartData: [
      {value:10},
      {value:11},
      {value:12},
      {value:15},
      {value:18},
    ]
  },
  {
    id: 4,
    titel: "OUTSTANDING BILLS",
    number: "$ 17,945",
    description:"183 Unpaid - 80 Overdue",
    chartColor: "#dc2626",
    chartData: [
      {value:23},
      {value:18},
      {value:15},
      {value:11},
      {value:10},
    ]
  },
];

const secondCard = [
  {
    id: 1,
    title: "TODAY APPOINTMENT",
    time: "12:47",
    patient:"FAZILA AHMADI",
    status: "Approved",
  },
  {
   id: 2,
    title: "BED OCCUPANCY",
    totalBeds:54,
    occupied:36,
    available:18,
    percentage:67
  },
  {
    id:3,
    title:"MEDICINES STOCK",
    belowReorder:0,
    critical:0,
    expiring:26,
    days:30
  },
  {
    id:4,
    title:"BLOOD BANK",
    groups:[
      {type: "B+", count:0, color:"text-red-200"},
      {type: "A+", count:1, color:"text-red-200"},
      {type: "AB-", count:1, color:"text-red-200"},
      {type: "AB+", count:7, color:"text-gray-200" },
      {type: "O-", count:6, color:"text-gray-200"},
      {type: "A-", count:9, color:"text-gray-200"},
      {type: "B-", count:5, color:"text-yellow-200"},
      {type: "O+", count:2, color:"text-red-200"}
    ],
    today:0,
    thisWeek:12
  }
];
{/*recent Activity */}
const recentActivityData = [
  {
    id:1,
    user: "Fazila Ahmadi (Patient)",
    action:"posted bill payment",
    detail:"#TXN-12751",
    module:"CASH",
    amount:"$166",
    time:"just now"
  },
  {
    id:2,
    user: "Hajer Alizada (Doctor)",
    action:"posted bill payment",
    detail:"#TXN-12034",
    module:"CASH",
    amount:"$177",
    time:"just now"
  },
  {
    id:3,
    user: "Sharara Nadiry (Nurse)",
    action:"posted bill payment",
    detail:"#TXN-8850",
    module:"CASH",
    amount:" $121",
    time:"just now"
  },
  {
    id:4,
    user: "Bashir Hussain (Doctor)",
    action:"posted bill payment",
    detail:"#TXN-6750",
    module:"CASH",
    amount:" $200",
    time:"just now"
  },
  {
    id:5,
    user: "Ali Ahmadi (Nurse)",
    action:"posted bill payment",
    detail:"#TXN-8790",
    module:"CASH",
    amount:" $191",
    time:"just now"
  },
  {
    id:6,
    user: "Zahra Ahmadi (Patinet)",
    action:"posted bill payment",
    detail:"#TXN-1250",
    module:"CASH",
    amount:" $150",
    time:"just now"
  },
]
 {/*stff Attendance Dtat */}

 const SAData =[
  {
    id:1,
    role:"Doctor",
    total:4,
    present:4
  },
  {
    id:2,
    role:"Nurse",
    total:2,
    present:2
  },
  {
    id:3,
    role:"Admin",
    total:1,
    present:1
  },
  {
    id:4,
    role:"Accountant",
    total:1,
    present:1
  },
  {
    id:5,
    role:"Pharmacist",
    total:1,
    present:1
  },
  {
    id:6,
    role:"Laboratory",
    total:1,
    present:1
  },
 
  {
    id:7,
    role:"User",
    total:1,
    present:1
  },
  {
    id:8,
    role:"Receptionist",
    total:1,
    present:1
  },
 ]
  {/* income module data */}

  const IncomeModuleData = [
    {
      id:1,
      name:"IPD",
      icon: faBed,
      amount:"$6,500",
      percentage:"16,2%",
      total: "$8,200"
    },
    {
      id:2,
      name:"OPD",
      icon: faStethoscope,
      amount:"$9,323",
      percentage:"23,3%",
      total: "$12,318"
    },
    {
      id:3,
      name:"Pharmacy",
      icon: faCapsules,
      amount:"$5,200",
      percentage:"13%",
      total: "$6,000"
    },
    
    {
      id:4,
      name:"Laborator",
      icon: faFlask,
      amount:"$3,500",
      percentage:"8,7%",
      total: "$4,000"
    },
    {
      id:5,
      name:"Genral",
      icon: faMoneyBill,
      amount:"$2,500",
      percentage:"6,2%",
      total: "$3,000"
    },
    {
      id:6,
      name:"Blood Bank",
      icon: faDroplet,
      amount:"$3,000",
      percentage:"7,5%",
      total: "$3,500"
    },
    {
      id:7,
      name:"Invoce",
      icon: faFileInvoice,
      amount:"$5,991",
      percentage:"15%",
      total: "$6,500"
    },
  ]
export { cards,secondCard, recentActivityData, SAData, IncomeModuleData };
