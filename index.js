const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const users = [
  { id: 1, name: 'An', phoneNumber: '0901000001', idNumber: '079099000001' },
  { id: 2, name: 'Binh', phoneNumber: '0901000002', idNumber: '079099000002' },
  { id: 3, name: 'Cuong', phoneNumber: '0901000003', idNumber: '079099000003' },
  { id: 4, name: 'Dung', phoneNumber: '0901000004', idNumber: '079099000004' },
  { id: 5, name: 'Hoa', phoneNumber: '0901000005', idNumber: '079099000005' },
  { id: 6, name: 'Minh', phoneNumber: '0901000006', idNumber: '079099000006' },
  { id: 7, name: 'Lan', phoneNumber: '0901000007', idNumber: '079099000007' },
  { id: 8, name: 'Tuan', phoneNumber: '0901000008', idNumber: '079099000008' },
  { id: 9, name: 'Linh', phoneNumber: '0901000009', idNumber: '079099000009' },
  { id: 10, name: 'Nam', phoneNumber: '0901000010', idNumber: '079099000010' },
  { id: 11, name: 'Trang', phoneNumber: '0901000011', idNumber: '079099000011' },
  { id: 12, name: 'Huy', phoneNumber: '0901000012', idNumber: '079099000012' },
  { id: 13, name: 'Mai', phoneNumber: '0901000013', idNumber: '079099000013' },
  { id: 14, name: 'Khoa', phoneNumber: '0901000014', idNumber: '079099000014' },
  { id: 15, name: 'Ngoc', phoneNumber: '0901000015', idNumber: '079099000015' },
  { id: 16, name: 'Phuc', phoneNumber: '0901000016', idNumber: '079099000016' },
  { id: 17, name: 'Thao', phoneNumber: '0901000017', idNumber: '079099000017' },
  { id: 18, name: 'Dat', phoneNumber: '0901000018', idNumber: '079099000018' },
  { id: 19, name: 'Vy', phoneNumber: '0901000019', idNumber: '079099000019' },
  { id: 20, name: 'Duc', phoneNumber: '0901000020', idNumber: '079099000020' },
  { id: 21, name: 'Hanh', phoneNumber: '0901000021', idNumber: '079099000021' },
  { id: 22, name: 'Long', phoneNumber: '0901000022', idNumber: '079099000022' },
  { id: 23, name: 'Nhi', phoneNumber: '0901000023', idNumber: '079099000023' },
  { id: 24, name: 'Quang', phoneNumber: '0901000024', idNumber: '079099000024' },
  { id: 25, name: 'Quynh', phoneNumber: '0901000025', idNumber: '079099000025' },
  { id: 26, name: 'Son', phoneNumber: '0901000026', idNumber: '079099000026' },
  { id: 27, name: 'Tam', phoneNumber: '0901000027', idNumber: '079099000027' },
  { id: 28, name: 'Thanh', phoneNumber: '0901000028', idNumber: '079099000028' },
  { id: 29, name: 'Tien', phoneNumber: '0901000029', idNumber: '079099000029' },
  { id: 30, name: 'Trung', phoneNumber: '0901000030', idNumber: '079099000030' },
  { id: 31, name: 'Uyen', phoneNumber: '0901000031', idNumber: '079099000031' },
  { id: 32, name: 'Vinh', phoneNumber: '0901000032', idNumber: '079099000032' },
  { id: 33, name: 'Yen', phoneNumber: '0901000033', idNumber: '079099000033' },
  { id: 34, name: 'Bao', phoneNumber: '0901000034', idNumber: '079099000034' },
  { id: 35, name: 'Chi', phoneNumber: '0901000035', idNumber: '079099000035' },
  { id: 36, name: 'Duy', phoneNumber: '0901000036', idNumber: '079099000036' },
  { id: 37, name: 'Giang', phoneNumber: '0901000037', idNumber: '079099000037' },
  { id: 38, name: 'Hai', phoneNumber: '0901000038', idNumber: '079099000038' },
  { id: 39, name: 'Hieu', phoneNumber: '0901000039', idNumber: '079099000039' },
  { id: 40, name: 'Khang', phoneNumber: '0901000040', idNumber: '079099000040' },
  { id: 41, name: 'Khanh', phoneNumber: '0901000041', idNumber: '079099000041' },
  { id: 42, name: 'Kien', phoneNumber: '0901000042', idNumber: '079099000042' },
  { id: 43, name: 'Lam', phoneNumber: '0901000043', idNumber: '079099000043' },
  { id: 44, name: 'Loc', phoneNumber: '0901000044', idNumber: '079099000044' },
  { id: 45, name: 'My', phoneNumber: '0901000045', idNumber: '079099000045' },
  { id: 46, name: 'Nga', phoneNumber: '0901000046', idNumber: '079099000046' },
  { id: 47, name: 'Nhat', phoneNumber: '0901000047', idNumber: '079099000047' },
  { id: 48, name: 'Phat', phoneNumber: '0901000048', idNumber: '079099000048' },
  { id: 49, name: 'Phuong', phoneNumber: '0901000049', idNumber: '079099000049' },
  { id: 50, name: 'Truc', phoneNumber: '0901000050', idNumber: '079099000050' },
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

// Welcome message
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to my-api' });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Create a new user
app.post('/users', (req, res) => {
  const { name, phoneNumber = null, idNumber = null } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'name is required' });
  }

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name: name.trim(),
    phoneNumber: phoneNumber ? String(phoneNumber).trim() : null,
    idNumber: idNumber ? String(idNumber).trim() : null,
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

// Update a user (save phone number and ID number)
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { name, phoneNumber, idNumber } = req.body;
  if (phoneNumber === undefined && idNumber === undefined && name === undefined) {
    return res.status(400).json({ message: 'At least one of name, phoneNumber, or idNumber is required' });
  }

  if (name !== undefined) {
    if (!String(name).trim()) {
      return res.status(400).json({ message: 'name cannot be empty' });
    }
    user.name = String(name).trim();
  }
  if (phoneNumber !== undefined) {
    user.phoneNumber = phoneNumber === null ? null : String(phoneNumber).trim();
  }
  if (idNumber !== undefined) {
    user.idNumber = idNumber === null ? null : String(idNumber).trim();
  }

  res.json({ message: 'User updated successfully', user });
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

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
