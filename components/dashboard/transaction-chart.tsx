"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"

const mockData = [
  { hour: "00:00", count: 5, amount: 12500 },
  { hour: "04:00", count: 2, amount: 3400 },
  { hour: "08:00", count: 24, amount: 45600 },
  { hour: "12:00", count: 38, amount: 89200 },
  { hour: "16:00", count: 45, amount: 102300 },
  { hour: "20:00", count: 31, amount: 67800 },
]

export function TransactionChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={mockData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
        <XAxis dataKey="hour" stroke="#737373" fontSize={12} />
        <YAxis stroke="#737373" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e5e5",
            borderRadius: "8px",
          }}
        />
        <Line type="monotone" dataKey="count" stroke="#00a651" strokeWidth={2} dot={{ fill: "#00a651", r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
