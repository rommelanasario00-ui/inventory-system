"use client"

import { useState } from "react"
import { Search, UserPlus, MoreVertical } from "lucide-react"
import { Card } from "@/components/Card"
import { Table } from "@/components/Table"

export default function StudentsPage() {
  const [query, setQuery] = useState("")

  // Dummy student data (you can replace this with API data later)
  const students = [
    { Name: "Juan Dela Cruz", Course: "BS Computer Science", YearLevel: "3rd Year", Status: "Enrolled" },
    { Name: "Maria Santos", Course: "BS Accountancy", YearLevel: "2nd Year", Status: "Enrolled" },
    { Name: "Carlos Reyes", Course: "BA Psychology", YearLevel: "4th Year", Status: "On Leave" },
    { Name: "Angela Cruz", Course: "BS Marketing", YearLevel: "1st Year", Status: "Enrolled" },
    { Name: "Luis Navarro", Course: "BS Information Tech", YearLevel: "3rd Year", Status: "Inactive" },
  ]

  // Simple search filter
  const filtered = students.filter((student) =>
    student.Name.toLowerCase().includes(query.toLowerCase()) ||
    student.Course.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Students</h1>
          <p className="text-gray-500 text-sm">
            Manage student information, course details, and enrollment status.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md mt-3 sm:mt-0 transition">
          <UserPlus size={16} />
          Add Student
        </button>
      </div>

      {/* Search bar */}
      <Card>
        <div className="flex items-center gap-2 border-b p-3">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search students..."
            className="flex-1 outline-none p-1 text-sm bg-transparent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Student table */}
        <div className="p-3">
          <Table
            columns={["Name", "Course", "Year Level", "Status", "Actions"]}
            data={filtered.map((student) => ({
              ...student,
              Actions: (
                <button className="p-1 rounded hover:bg-gray-100 transition">
                  <MoreVertical size={16} />
                </button>
              ),
            }))}
          />
        </div>
      </Card>
    </div>
  )
}

