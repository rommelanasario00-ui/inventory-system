"use client"

import { useState } from "react"
import { Search, BookPlus, CheckCircle2, Clock, MoreVertical } from "lucide-react"
import { Card } from "@/components/Card"
import { Table } from "@/components/Table"

export default function BookInventoryPage() {
  const [query, setQuery] = useState("")

  // Dummy book inventory data
  const books = [
    {
      Title: "The Great Gatsby",
      Author: "F. Scott Fitzgerald",
      Genre: "Classic Fiction",
      Copies: 12,
      Status: "Available",
    },
    {
      Title: "To Kill a Mockingbird",
      Author: "Harper Lee",
      Genre: "Historical Fiction",
      Copies: 5,
      Status: "Borrowed",
    },
    {
      Title: "1984",
      Author: "George Orwell",
      Genre: "Dystopian",
      Copies: 8,
      Status: "Available",
    },
    {
      Title: "Clean Code",
      Author: "Robert C. Martin",
      Genre: "Programming",
      Copies: 3,
      Status: "Reserved",
    },
  ]

  // Filter books
  const filtered = books.filter(
    (b) =>
      b.Title.toLowerCase().includes(query.toLowerCase()) ||
      b.Author.toLowerCase().includes(query.toLowerCase()) ||
      b.Genre.toLowerCase().includes(query.toLowerCase())
  )

  // Helper for colored status labels
  const StatusBadge = ({ status }) => {
    let colors = "bg-gray-100 text-gray-700"
    let Icon = Clock

    if (status === "Available") {
      colors = "bg-green-100 text-green-700"
      Icon = CheckCircle2
    } else if (status === "Borrowed") {
      colors = "bg-yellow-100 text-yellow-700"
    } else if (status === "Reserved") {
      colors = "bg-blue-100 text-blue-700"
    }

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${colors}`}>
        <Icon size={12} />
        {status}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Book Inventory</h1>
          <p className="text-gray-500 text-sm">
            Manage your library’s collection, track book availability, and monitor stock levels.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md mt-3 sm:mt-0 transition">
          <BookPlus size={16} />
          Add New Book
        </button>
      </div>

      {/* Search bar */}
      <Card>
        <div className="flex items-center gap-2 border-b p-3">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by title, author, or genre..."
            className="flex-1 outline-none p-1 text-sm bg-transparent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Book table */}
        <div className="p-3">
          <Table
            columns={["Title", "Author", "Genre", "Copies", "Status", "Actions"]}
            data={filtered.map((b) => ({
              ...b,
              Status: <StatusBadge status={b.Status} />,
              Actions: (
                <button className="p-1 rounded hover:bg-gray-100 transition" title="More">
                  <MoreVertical size={16} />
                </button>
              ),
            }))}
          />
        </div>
      </Card>

      {/* Inventory summary */}
      <Card title="Inventory Summary">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-500">Total Books</p>
            <p className="text-lg font-semibold">328</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Available</p>
            <p className="text-lg font-semibold">280</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Borrowed</p>
            <p className="text-lg font-semibold">35</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Reserved</p>
            <p className="text-lg font-semibold">13</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
