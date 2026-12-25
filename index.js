const express = require('express');
const app = express();
const PORT = 3000;

const users = [
  { id: 1, name: 'An' },
  { id: 2, name: 'Binh' },
];

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
];

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Get one user by id
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Get one book by id
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
