"use client"

import { useState } from "react"
import { Search, BookPlus, MoreVertical } from "lucide-react"
import { Card } from "@/components/Card"
import { Table } from "@/components/Table"

export default function BooksPage() {
  const [query, setQuery] = useState("")

  // Expanded book data (20 entries)
  const books = [
    { Title: "The Great Gatsby", Author: "F. Scott Fitzgerald", Genre: "Classic Fiction", Status: "Available" },
    { Title: "To Kill a Mockingbird", Author: "Harper Lee", Genre: "Historical Fiction", Status: "Borrowed" },
    { Title: "1984", Author: "George Orwell", Genre: "Dystopian", Status: "Available" },
    { Title: "The Lean Startup", Author: "Eric Ries", Genre: "Business", Status: "Reserved" },
    { Title: "Clean Code", Author: "Robert C. Martin", Genre: "Programming", Status: "Available" },
    { Title: "The Hobbit", Author: "J.R.R. Tolkien", Genre: "Fantasy", Status: "Available" },
    { Title: "Pride and Prejudice", Author: "Jane Austen", Genre: "Romance", Status: "Borrowed" },
    { Title: "The Catcher in the Rye", Author: "J.D. Salinger", Genre: "Coming-of-Age", Status: "Available" },
    { Title: "Moby-Dick", Author: "Herman Melville", Genre: "Adventure", Status: "Reserved" },
    { Title: "Brave New World", Author: "Aldous Huxley", Genre: "Science Fiction", Status: "Available" },
    { Title: "Sapiens: A Brief History of Humankind", Author: "Yuval Noah Harari", Genre: "Non-Fiction", Status: "Available" },
    { Title: "The Pragmatic Programmer", Author: "Andrew Hunt & David Thomas", Genre: "Programming", Status: "Borrowed" },
    { Title: "The Alchemist", Author: "Paulo Coelho", Genre: "Philosophical Fiction", Status: "Available" },
    { Title: "Atomic Habits", Author: "James Clear", Genre: "Self-Help", Status: "Available" },
    { Title: "Dune", Author: "Frank Herbert", Genre: "Science Fiction", Status: "Reserved" },
    { Title: "The Design of Everyday Things", Author: "Don Norman", Genre: "Design", Status: "Available" },
    { Title: "Thinking, Fast and Slow", Author: "Daniel Kahneman", Genre: "Psychology", Status: "Borrowed" },
    { Title: "The Art of War", Author: "Sun Tzu", Genre: "Strategy", Status: "Available" },
    { Title: "Meditations", Author: "Marcus Aurelius", Genre: "Philosophy", Status: "Available" },
    { Title: "Harry Potter and the Sorcerer’s Stone", Author: "J.K. Rowling", Genre: "Fantasy", Status: "Borrowed" },
  ]

  // Simple search filter
  const filtered = books.filter((book) =>
    book.Title.toLowerCase().includes(query.toLowerCase()) ||
    book.Author.toLowerCase().includes(query.toLowerCase()) ||
    book.Genre.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Book Inventory</h1>
          <p className="text-gray-500 text-sm">
            Manage your library’s books, authors, and availability status.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md mt-3 sm:mt-0 transition">
          <BookPlus size={16} />
          Add Book
        </button>
      </div>

      {/* Search bar */}
      <Card>
        <div className="flex items-center gap-2 border-b p-3">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search books..."
            className="flex-1 outline-none p-1 text-sm bg-transparent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Book table */}
        <div className="p-3">
          <Table
            columns={["Title", "Author", "Genre", "Status", "Actions"]}
            data={filtered.map((book) => ({
              ...book,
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
