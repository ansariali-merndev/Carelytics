"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadialBarChart,
  RadialBar,
} from "recharts";
import doctors from "../../data/doctor";

// Step 1: Chart Data banaye
const patientTreatedData = doctors.map((doc) => ({
  name: doc.name,
  patientsTreated: doc.patientsTreated,
  appointmentsToday: doc.appointmentsToday,
}));

const doctorRatingData = doctors.map((doc) => ({
  name: doc.name,
  rating: doc.rating * 20, // % me convert (5*20=100)
}));

// Step 2: Chart Components
export default function DoctorCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* Bar Chart - Patients Treated */}
      <div className="bg-white rounded-2xl shadow-md p-4">
        <h2 className="text-lg font-semibold mb-4">
          Patients Treated by Doctors
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={patientTreatedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" hide />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="patientsTreated"
              fill="#2563eb"
              name="Patients Treated"
            />
            <Bar
              dataKey="appointmentsToday"
              fill="#10b981"
              name="Appointments Today"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Radial Chart - Doctor Ratings */}
      <div className="bg-white rounded-2xl shadow-md p-4">
        <h2 className="text-lg font-semibold mb-4">Doctor Ratings (%)</h2>
        <ResponsiveContainer width="100%" height={350}>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="10%"
            outerRadius="90%"
            barSize={10}
            data={doctorRatingData}
          >
            <RadialBar background dataKey="rating" fill="#f59e0b" />
            <Legend
              iconSize={10}
              layout="vertical"
              verticalAlign="middle"
              align="right"
            />
            <Tooltip />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
