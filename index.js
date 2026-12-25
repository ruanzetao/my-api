const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const users = [
  { id: 1, name: 'An' },
  { id: 2, name: 'Binh' },
  { id: 3, name: 'Cuong' },
  { id: 4, name: 'Dung' },
  { id: 5, name: 'Hoa' },
];

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', borrowedBy: 1 },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', borrowedBy: null },
  { id: 3, title: 'Design Patterns', author: 'Erich Gamma', borrowedBy: 2 },
  { id: 4, title: 'Refactoring', author: 'Martin Fowler', borrowedBy: null },
  { id: 5, title: 'You Don\'t Know JS', author: 'Kyle Simpson', borrowedBy: 1 },
  { id: 6, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', borrowedBy: null },
];

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Create a new user
app.post('/users', (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'name is required' });
  }

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name: name.trim(),
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Get one user by id
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Delete a user by id
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });

  const [deletedUser] = users.splice(index, 1);
  books.forEach(b => {
    if (b.borrowedBy === deletedUser.id) b.borrowedBy = null;
  });

  res.json({ message: 'User deleted successfully', user: deletedUser });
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

// Delete a book by id
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Book not found' });

  const [deletedBook] = books.splice(index, 1);
  res.json({ message: 'Book deleted successfully', book: deletedBook });
});

// Borrow a book
app.post('/borrow', (req, res) => {
  const { userId, bookId } = req.body;
  if (!userId || !bookId) {
    return res.status(400).json({ message: 'userId and bookId are required' });
  }

  const user = users.find(u => u.id === Number(userId));
  if (!user) return res.status(404).json({ message: 'User not found' });

  const book = books.find(b => b.id === Number(bookId));
  if (!book) return res.status(404).json({ message: 'Book not found' });

  if (book.borrowedBy !== null) {
    return res.status(409).json({ message: 'Book is already borrowed' });
  }

  book.borrowedBy = user.id;
  res.json({ message: 'Book borrowed successfully', book });
});

// Return a book
app.post('/return', (req, res) => {
  const { bookId } = req.body;
  if (!bookId) {
    return res.status(400).json({ message: 'bookId is required' });
  }

  const book = books.find(b => b.id === Number(bookId));
  if (!book) return res.status(404).json({ message: 'Book not found' });

  if (book.borrowedBy === null) {
    return res.status(400).json({ message: 'Book is not currently borrowed' });
  }

  book.borrowedBy = null;
  res.json({ message: 'Book returned successfully', book });
});

// Get books borrowed by a user
app.get('/users/:id/books', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });

  const borrowedBooks = books.filter(b => b.borrowedBy === user.id);
  res.json(borrowedBooks);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
