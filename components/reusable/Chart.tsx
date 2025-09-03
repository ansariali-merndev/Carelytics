"use client";

import { Appointments } from "../../data/Appointment";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const grouped = Appointments.reduce<
  Record<string, { pending: number; completed: number; cancelled: number }>
>((acc, curr) => {
  if (!acc[curr.date]) {
    acc[curr.date] = { pending: 0, completed: 0, cancelled: 0 };
  }

  if (curr.status === "Pending") acc[curr.date].pending++;
  if (curr.status === "Completed") acc[curr.date].completed++;
  if (curr.status === "Cancelled") acc[curr.date].cancelled++;

  return acc;
}, {});

const chartData = Object.keys(grouped).map((date) => ({
  date,
  pending: grouped[date].pending,
  completed: grouped[date].completed,
  cancelled: grouped[date].cancelled,
}));

export const MyChart = () => {
  return (
    <div className="w-full h-[400px] p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Appointments Overview</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="pending"
            stroke="#f59e0b"
            name="Pending"
          />
          <Line
            type="monotone"
            dataKey="completed"
            stroke="#10b981"
            name="Completed"
          />
          <Line
            type="monotone"
            dataKey="cancelled"
            stroke="#ef4444"
            name="Cancelled"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
