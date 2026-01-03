# Notes Application

Full-stack notes application developed as a technical challenge.

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.5.9
- Spring Data JPA
- H2 Database
- Maven

### Frontend
- SPA frontend (to be implemented)

## Project Structure

backend/   -> Spring Boot REST API  
frontend/  -> SPA frontend  

## How to Run

### Backend

cd backend  
./mvnw spring-boot:run  

The backend will be available at:

http://localhost:8080  

## API Endpoints

POST /api/notes  
GET /api/notes/active  
GET /api/notes/archived  
PUT /api/notes/{id}  
PATCH /api/notes/{id}/archive  
DELETE /api/notes/{id}  

## Database

H2 in-memory database  
Managed via JPA / Hibernate  

