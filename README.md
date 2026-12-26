# my-api

A simple Express REST API for managing users, books, and book borrowing.

## Getting Started

```bash
npm install
node index.js
```

Server runs at `http://localhost:3000`.

---

## Endpoints Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome message |
| `GET` | `/health` | Health check (`{"status":"ok"}`) |
| `GET` | `/users` | Get all users |
| `POST` | `/users` | Create a new user |
| `GET` | `/users/:id` | Get a single user by ID |
| `PUT` | `/users/:id` | Update a user's `phoneNumber`, `idNumber`, or `name` |
| `DELETE` | `/users/:id` | Delete a user by ID |
| `GET` | `/users/:id/books` | Get all books currently borrowed by a user |
| `GET` | `/books` | Get all books |
| `GET` | `/books/:id` | Get a single book by ID |
| `DELETE` | `/books/:id` | Delete a book by ID |
| `POST` | `/borrow` | Borrow a book for a user |
| `POST` | `/return` | Return a borrowed book |

---

## Users API

### `GET /users`
Returns all users.

**Response `200 OK`**
```json
[
  { "id": 1, "name": "An" },
  { "id": 2, "name": "Binh" }
]
```

### `POST /users`
Creates a new user.

**Request Body**
```json
{
  "name": "Minh"
}
```

**Responses**
- `201 Created`
```json
{
  "id": 6,
  "name": "Minh"
}
```
- `400 Bad Request` — `{ "message": "name is required" }`

### `GET /users/:id`
Returns a single user by ID.

**Responses**
- `200 OK` — `{ "id": 1, "name": "An" }`
- `404 Not Found` — `{ "message": "User not found" }`

### `PUT /users/:id`
Updates a user's `phoneNumber`, `idNumber`, and/or `name`.

**Request Body**
```json
{
  "phoneNumber": "0901234567",
  "idNumber": "079099001234"
}
```

**Responses**
- `200 OK`
```json
{
  "message": "User updated successfully",
  "user": {
    "id": 1,
    "name": "An",
    "phoneNumber": "0901234567",
    "idNumber": "079099001234"
  }
}
```
- `400 Bad Request` — `{ "message": "At least one of name, phoneNumber, or idNumber is required" }` or `{ "message": "name cannot be empty" }`
- `404 Not Found` — `{ "message": "User not found" }`

### `DELETE /users/:id`
Deletes a user by ID and releases any books they had borrowed.

**Responses**
- `200 OK`
```json
{
  "message": "User deleted successfully",
  "user": { "id": 1, "name": "An" }
}
```
- `404 Not Found` — `{ "message": "User not found" }`

### `GET /users/:id/books`
Returns all books currently borrowed by the given user.

**Responses**
- `200 OK`
```json
[
  { "id": 1, "title": "Clean Code", "author": "Robert C. Martin", "borrowedBy": 1 }
]
```
- `404 Not Found` — `{ "message": "User not found" }`

---

## Books API

### `GET /books`
Returns all books. `borrowedBy` is the borrower's user ID, or `null` if available.

**Response `200 OK`**
```json
[
  { "id": 1, "title": "Clean Code", "author": "Robert C. Martin", "borrowedBy": 1 },
  { "id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "borrowedBy": null }
]
```

### `GET /books/:id`
Returns a single book by ID.

**Responses**
- `200 OK` — `{ "id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "borrowedBy": null }`
- `404 Not Found` — `{ "message": "Book not found" }`

### `DELETE /books/:id`
Deletes a book by ID.

**Responses**
- `200 OK`
```json
{
  "message": "Book deleted successfully",
  "book": { "id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "borrowedBy": null }
}
```
- `404 Not Found` — `{ "message": "Book not found" }`

---

## Borrowing API

### `POST /borrow`
Marks an available book as borrowed by a user.

**Request Body**
```json
{
  "userId": 1,
  "bookId": 2
}
```

**Responses**
- `200 OK`
```json
{
  "message": "Book borrowed successfully",
  "book": {
    "id": 2,
    "title": "The Pragmatic Programmer",
    "author": "Andrew Hunt",
    "borrowedBy": 1
  }
}
```
- `400 Bad Request` — `{ "message": "userId and bookId are required" }`
- `404 Not Found` — `{ "message": "User not found" }` or `{ "message": "Book not found" }`
- `409 Conflict` — `{ "message": "Book is already borrowed" }`

### `POST /return`
Returns a currently borrowed book.

**Request Body**
```json
{
  "bookId": 1
}
```

**Responses**
- `200 OK`
```json
{
  "message": "Book returned successfully",
  "book": {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "borrowedBy": null
  }
}
```
- `400 Bad Request` — `{ "message": "bookId is required" }` or `{ "message": "Book is not currently borrowed" }`
- `404 Not Found` — `{ "message": "Book not found" }`
