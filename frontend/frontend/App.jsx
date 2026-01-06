import { useEffect, useState } from "react";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "./services/api";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    availableCopies: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updateBook(editId, form);
      setEditId(null);
    } else {
      await addBook(form);
    }
    setForm({
      title: "",
      author: "",
      category: "",
      publishedYear: "",
      availableCopies: "",
    });
    loadBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditId(book._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Library Management System</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Author" value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <input placeholder="Category" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Published Year" value={form.publishedYear}
          onChange={(e) => setForm({ ...form, publishedYear: e.target.value })} />
        <input placeholder="Available Copies" value={form.availableCopies}
          onChange={(e) => setForm({ ...form, availableCopies: e.target.value })} />

        <button type="submit">
          {editId ? "Update Book" : "Add Book"}
        </button>
      </form>

      <hr />

      <ul>
        {books.map((book) => (
          <li key={book._id}>
            {book.title} - {book.author}
            <button onClick={() => handleEdit(book)}>Edit</button>
            <button onClick={() => deleteBook(book._id).then(loadBooks)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

