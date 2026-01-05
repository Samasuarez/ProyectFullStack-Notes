# Notes Application

Full-stack notes application developed as a technical challenge.

The application allows users to create notes, assign categories, archive them, and filter notes by category.  
It is implemented as a true Single Page Application (SPA) with a RESTful backend.

---

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.5.9
- Spring Data JPA
- Hibernate ORM
- H2 In-Memory Database
- Maven

### Frontend
- Node.js 24.12.0
- npm 11.6.2
- React 18
- Vite 7
- JavaScript (ES6+)

---

## Project Structure

backend/ Spring Boot REST API
frontend/ React SPA (Vite)

yaml
Copiar código

---

## How to Run

### Backend

```bash
cd backend
./mvnw spring-boot:run
Backend runs on:

arduino
Copiar código
http://localhost:8080
Frontend
bash
Copiar código
cd frontend
npm install
npm run dev
Frontend runs on:

arduino
Copiar código
http://localhost:5173
API Endpoints
Notes
POST /api/notes

GET /api/notes/active

GET /api/notes/archived

PUT /api/notes/{id}

PATCH /api/notes/{id}/archive

DELETE /api/notes/{id}

Categories
GET /api/categories

POST /api/notes/{noteId}/categories/{categoryId}

GET /api/notes/by-category/{categoryId}

Features
Phase 1 (Mandatory)
Create, edit and delete notes

Archive and unarchive notes

List active notes

List archived notes

Data persistence using ORM and relational database

Phase 2 (Extra)
Assign categories to notes

Filter notes by category

Database
H2 in-memory relational database

Managed via JPA / Hibernate

Schema auto-generated at runtime

Authentication
No authentication implemented

