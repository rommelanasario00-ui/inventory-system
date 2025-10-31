import { Card } from "@/components/Card"
import { Table } from "@/components/Table"
import { Users, Wallet, Calendar, TrendingUp } from "lucide-react"

export default function DashboardPage() {

  const stats = [
    {
      title: "Total Students",
      value: "132",
      icon: <Users size={22} />,
    },
    {
      title: "Pending Fees",
      value: "5",
      icon: <Wallet size={22} />,
    },
    {
      title: "This Month’s Processed",
      value: "127",
      icon: <Calendar size={22} />,
    },
    {
      title: "Average Tuition",
      value: "₱42,000",
      icon: <TrendingUp size={22} />,
    },
  ]

  const students = [
    { Name: "Rommel Anasario", Department: "BSIS", Status: "Active" },
    { Name: "Recalyn Hachaso", Department: "BSIS", Status: "On Leave" },
    { Name: "Melchor Matalang", Department: "BSIS", Status: "On Leave" },
    { Name: "Bea Mae Fruelda", Department: "BSIS", Status: "Active" },
    { Name: "Rainy Jane Magbata", Department: "BSIS", Status: "On Leave" },
    { Name: "Rhondel Dela Cruz", Department: "BSIS", Status: "Active" },
    { Name: "Inigo Joaquin Vasquez", Department: "BSIS", Status: "Active" },
  ]

  return (
    <div className="space-y-6">
      {/* Dashboard header */}
      <div>
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Overview of student performance and financial activity.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.title} title={s.title} value={s.value} icon={s.icon} />
        ))}
      </div>

      {/* Financial summary */}
      <Card title="Tuition Summary">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-500">Total Tuition (₱)</p>
            <p className="text-lg font-semibold">512,000</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Scholarships</p>
            <p className="text-lg font-semibold">42,000</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Deductions</p>
            <p className="text-lg font-semibold">18,000</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Net Collected</p>
            <p className="text-lg font-semibold">494,000</p>
          </div>
        </div>
      </Card>

      {/* Student preview */}
      <Card title="Recent Students">
        <Table
          columns={["Name", "Department", "Status"]}
          data={students}
        />
      </Card>
    </div>
  )
}
