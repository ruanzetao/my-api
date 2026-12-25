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
  { id: 6, name: 'Minh' },
  { id: 7, name: 'Lan' },
  { id: 8, name: 'Tuan' },
  { id: 9, name: 'Linh' },
  { id: 10, name: 'Nam' },
  { id: 11, name: 'Trang' },
  { id: 12, name: 'Huy' },
  { id: 13, name: 'Mai' },
  { id: 14, name: 'Khoa' },
  { id: 15, name: 'Ngoc' },
  { id: 16, name: 'Phuc' },
  { id: 17, name: 'Thao' },
  { id: 18, name: 'Dat' },
  { id: 19, name: 'Vy' },
  { id: 20, name: 'Duc' },
  { id: 21, name: 'Hanh' },
  { id: 22, name: 'Long' },
  { id: 23, name: 'Nhi' },
  { id: 24, name: 'Quang' },
  { id: 25, name: 'Quynh' },
  { id: 26, name: 'Son' },
  { id: 27, name: 'Tam' },
  { id: 28, name: 'Thanh' },
  { id: 29, name: 'Tien' },
  { id: 30, name: 'Trung' },
  { id: 31, name: 'Uyen' },
  { id: 32, name: 'Vinh' },
  { id: 33, name: 'Yen' },
  { id: 34, name: 'Bao' },
  { id: 35, name: 'Chi' },
  { id: 36, name: 'Duy' },
  { id: 37, name: 'Giang' },
  { id: 38, name: 'Hai' },
  { id: 39, name: 'Hieu' },
  { id: 40, name: 'Khang' },
  { id: 41, name: 'Khanh' },
  { id: 42, name: 'Kien' },
  { id: 43, name: 'Lam' },
  { id: 44, name: 'Loc' },
  { id: 45, name: 'My' },
  { id: 46, name: 'Nga' },
  { id: 47, name: 'Nhat' },
  { id: 48, name: 'Phat' },
  { id: 49, name: 'Phuong' },
  { id: 50, name: 'Truc' },
];

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', borrowedBy: 1 },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', borrowedBy: null },
  { id: 3, title: 'Design Patterns', author: 'Erich Gamma', borrowedBy: 2 },
  { id: 4, title: 'Refactoring', author: 'Martin Fowler', borrowedBy: null },
  { id: 5, title: 'You Don\'t Know JS', author: 'Kyle Simpson', borrowedBy: 1 },
  { id: 6, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', borrowedBy: null },
  { id: 7, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', borrowedBy: 3 },
  { id: 8, title: 'Code Complete', author: 'Steve McConnell', borrowedBy: null },
  { id: 9, title: 'The Mythical Man-Month', author: 'Frederick P. Brooks Jr.', borrowedBy: 4 },
  { id: 10, title: 'Domain-Driven Design', author: 'Eric Evans', borrowedBy: null },
  { id: 11, title: 'Effective Java', author: 'Joshua Bloch', borrowedBy: 5 },
  { id: 12, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', borrowedBy: null },
  { id: 13, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', borrowedBy: 6 },
  { id: 14, title: 'Head First Design Patterns', author: 'Eric Freeman', borrowedBy: null },
  { id: 15, title: 'Clean Architecture', author: 'Robert C. Martin', borrowedBy: 7 },
  { id: 16, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', borrowedBy: null },
  { id: 17, title: 'Test Driven Development', author: 'Kent Beck', borrowedBy: 8 },
  { id: 18, title: 'Continuous Delivery', author: 'Jez Humble', borrowedBy: null },
  { id: 19, title: 'The Phoenix Project', author: 'Gene Kim', borrowedBy: 9 },
  { id: 20, title: 'The DevOps Handbook', author: 'Gene Kim', borrowedBy: null },
  { id: 21, title: 'Site Reliability Engineering', author: 'Betsy Beyer', borrowedBy: 10 },
  { id: 22, title: 'System Design Interview', author: 'Alex Xu', borrowedBy: null },
  { id: 23, title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', borrowedBy: 11 },
  { id: 24, title: 'Structure and Interpretation of Computer Programs', author: 'Harold Abelson', borrowedBy: null },
  { id: 25, title: 'Compilers: Principles, Techniques, and Tools', author: 'Alfred V. Aho', borrowedBy: 12 },
  { id: 26, title: 'Operating System Concepts', author: 'Abraham Silberschatz', borrowedBy: null },
  { id: 27, title: 'Computer Networking: A Top-Down Approach', author: 'James F. Kurose', borrowedBy: 13 },
  { id: 28, title: 'Database Internals', author: 'Alex Petrov', borrowedBy: null },
  { id: 29, title: 'High Performance MySQL', author: 'Silvia Botros', borrowedBy: 14 },
  { id: 30, title: 'Learning SQL', author: 'Alan Beaulieu', borrowedBy: null },
  { id: 31, title: 'Fluent Python', author: 'Luciano Ramalho', borrowedBy: 15 },
  { id: 32, title: 'Python Crash Course', author: 'Eric Matthes', borrowedBy: null },
  { id: 33, title: 'The Go Programming Language', author: 'Alan A. A. Donovan', borrowedBy: 16 },
  { id: 34, title: 'The Rust Programming Language', author: 'Steve Klabnik', borrowedBy: null },
  { id: 35, title: 'Programming TypeScript', author: 'Boris Cherny', borrowedBy: 17 },
  { id: 36, title: 'Effective TypeScript', author: 'Dan Vanderkam', borrowedBy: null },
  { id: 37, title: 'Node.js Design Patterns', author: 'Mario Casciaro', borrowedBy: 18 },
  { id: 38, title: 'Learning React', author: 'Alex Banks', borrowedBy: null },
  { id: 39, title: 'Building Microservices', author: 'Sam Newman', borrowedBy: 19 },
  { id: 40, title: 'Release It!', author: 'Michael T. Nygard', borrowedBy: null },
  { id: 41, title: 'Enterprise Integration Patterns', author: 'Gregor Hohpe', borrowedBy: 20 },
  { id: 42, title: 'Patterns of Enterprise Application Architecture', author: 'Martin Fowler', borrowedBy: null },
  { id: 43, title: 'Software Architecture: The Hard Parts', author: 'Neal Ford', borrowedBy: null },
  { id: 44, title: 'Fundamentals of Software Architecture', author: 'Mark Richards', borrowedBy: null },
  { id: 45, title: 'A Philosophy of Software Design', author: 'John Ousterhout', borrowedBy: 21 },
  { id: 46, title: 'The Art of Computer Programming', author: 'Donald E. Knuth', borrowedBy: null },
  { id: 47, title: 'Grokking Algorithms', author: 'Aditya Bhargava', borrowedBy: 22 },
  { id: 48, title: 'Deep Learning', author: 'Ian Goodfellow', borrowedBy: null },
  { id: 49, title: 'Hands-On Machine Learning', author: 'Aurelien Geron', borrowedBy: 23 },
  { id: 50, title: 'Kubernetes in Action', author: 'Marko Luksa', borrowedBy: null },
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
