"use client"

import { useState } from "react"
import { Search, BookPlus, CheckCircle2, Clock, MoreVertical } from "lucide-react"
import { Card } from "@/components/Card"
import { Table } from "@/components/Table"

export default function BookInventoryPage() {
  const [query, setQuery] = useState("")

  // Generate 100 dummy books with varied titles
  const generateBooks = () => {
    const genres = [
      "Fiction",
      "History",
      "Science",
      "Fantasy",
      "Biography",
      "Programming",
      "Mystery",
      "Romance",
      "Adventure",
      "Philosophy",
    ]
    const authors = [
      "John Smith",
      "Jane Doe",
      "Emily Carter",
      "Robert Brown",
      "Sarah Johnson",
      "David Wilson",
      "Laura Martinez",
      "Michael Clark",
      "Olivia Lewis",
      "Daniel Lee",
    ]

    const titleParts1 = [
      "Shadow",
      "Dream",
      "Code",
      "Empire",
      "Whisper",
      "Ocean",
      "Mind",
      "Secret",
      "Garden",
      "Journey",
      "Legacy",
      "Storm",
      "Memory",
      "Destiny",
      "Labyrinth",
      "Galaxy",
      "Chronicle",
      "Soul",
      "Light",
      "Truth",
    ]

    const titleParts2 = [
      "of the Night",
      "in the Mist",
      "of Tomorrow",
      "of Dreams",
      "of Fire",
      "and Stone",
      "of the Mind",
      "of Time",
      "and Fate",
      "of Shadows",
      "of the Sea",
      "of Hope",
      "of Reality",
      "of Infinity",
      "and Magic",
      "of Steel",
      "of Silence",
      "of Love",
      "of Code",
      "of the Stars",
    ]

    const books = []

    // Helper to generate a random title
    const randomTitle = () => {
      const part1 = titleParts1[Math.floor(Math.random() * titleParts1.length)]
      const part2 = titleParts2[Math.floor(Math.random() * titleParts2.length)]
      return `${part1} ${part2}`
    }

    // Generate 50 Available
    for (let i = 0; i < 50; i++) {
      books.push({
        Title: randomTitle(),
        Author: authors[i % authors.length],
        Genre: genres[i % genres.length],
        Copies: Math.floor(Math.random() * 10) + 1,
        Status: "Available",
      })
    }

    // Generate 30 Borrowed
    for (let i = 0; i < 30; i++) {
      books.push({
        Title: randomTitle(),
        Author: authors[(i + 2) % authors.length],
        Genre: genres[(i + 3) % genres.length],
        Copies: Math.floor(Math.random() * 10) + 1,
        Status: "Borrowed",
      })
    }

    // Generate 20 Reserved
    for (let i = 0; i < 20; i++) {
      books.push({
        Title: randomTitle(),
        Author: authors[(i + 4) % authors.length],
        Genre: genres[(i + 5) % genres.length],
        Copies: Math.floor(Math.random() * 10) + 1,
        Status: "Reserved",
      })
    }

    return books
  }

  const books = generateBooks()

  // Filter books
  const filtered = books.filter(
    (b) =>
      b.Title.toLowerCase().includes(query.toLowerCase()) ||
      b.Author.toLowerCase().includes(query.toLowerCase()) ||
      b.Genre.toLowerCase().includes(query.toLowerCase())
  )

  // Status badge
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

  // Dynamic totals
  const totalBooks = books.reduce((sum, b) => sum + b.Copies, 0)
  const available = books.filter((b) => b.Status === "Available").reduce((sum, b) => sum + b.Copies, 0)
  const borrowed = books.filter((b) => b.Status === "Borrowed").reduce((sum, b) => sum + b.Copies, 0)
  const reserved = books.filter((b) => b.Status === "Reserved").reduce((sum, b) => sum + b.Copies, 0)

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
        <div className="p-3 overflow-auto">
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
            <p className="text-lg font-semibold">{totalBooks}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Available</p>
            <p className="text-lg font-semibold text-green-700">{available}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Borrowed</p>
            <p className="text-lg font-semibold text-yellow-700">{borrowed}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Reserved</p>
            <p className="text-lg font-semibold text-blue-700">{reserved}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
