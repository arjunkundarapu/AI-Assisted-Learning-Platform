# AALP Backend - AI-Assisted Learning Platform

A Spring Boot backend for an AI-assisted learning platform with user authentication, course management, and resource handling.

## Tech Stack
- **Framework**: Spring Boot 3.2.0
- **Build Tool**: Maven
- **Database**: MySQL
- **ORM**: Spring Data JPA
- **Validation**: Jakarta Validation

## Project Structure
```
com.aalp
├── AalpApplication.java          # Main application entry point
├── controller/                    # REST Controllers
│   ├── AuthController.java       # Authentication endpoints
│   ├── CourseController.java     # Course CRUD endpoints
│   └── ResourceController.java   # Resource management endpoints
├── dto/                          # Data Transfer Objects
│   ├── UserDTO.java
│   ├── LoginDTO.java
│   ├── CourseDTO.java
│   └── ResourceDTO.java
├── entity/                       # JPA Entities
│   ├── User.java
│   ├── Course.java
│   └── Resource.java
├── exception/                    # Exception Handling
│   └── GlobalExceptionHandler.java
├── repository/                   # Data Access Layer
│   ├── UserRepository.java
│   ├── CourseRepository.java
│   └── ResourceRepository.java
└── service/                      # Business Logic Layer
    ├── UserService.java
    ├── CourseService.java
    └── ResourceService.java
```

## Setup Instructions

### 1. Database Configuration
Update `src/main/resources/application.properties` with your MySQL credentials:
```properties
spring.datasource.username=root
spring.datasource.password=your_password_here
spring.datasource.url=jdbc:mysql://localhost:3306/aalp_db?createDatabaseIfNotExist=true
```

### 2. Build the Project
```bash
mvn clean install
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication APIs

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Course APIs

#### Get All Courses
```
GET /api/courses
```

#### Get Course by ID
```
GET /api/courses/{id}
```

#### Create Course
```
POST /api/courses
Content-Type: application/json

{
  "title": "Introduction to Python",
  "description": "Learn Python from scratch"
}
```

#### Update Course
```
PUT /api/courses/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description"
}
```

#### Delete Course
```
DELETE /api/courses/{id}
```

### Resource APIs

#### Get All Resources
```
GET /api/resources
```

#### Get Resources by Course ID
```
GET /api/resources/course/{courseId}
```

#### Get Resource by ID
```
GET /api/resources/{id}
```

#### Create Resource
```
POST /api/resources
Content-Type: application/json

{
  "courseId": 1,
  "type": "note",
  "content": "Resource content here..."
}
```

#### Update Resource
```
PUT /api/resources/{id}
Content-Type: application/json

{
  "courseId": 1,
  "type": "video",
  "content": "Updated content..."
}
```

#### Delete Resource
```
DELETE /api/resources/{id}
```

## Entity Models

### User
- `id`: Long (auto-generated)
- `name`: String (required, 2-100 chars)
- `email`: String (required, unique, valid email)
- `password`: String (required, min 6 chars)

### Course
- `id`: Long (auto-generated)
- `title`: String (required, 3-200 chars)
- `description`: String (required, max 2000 chars)

### Resource
- `id`: Long (auto-generated)
- `course_id`: Long (foreign key to Course)
- `type`: String (note/video)
- `content`: Text (LOB)

## Important Notes

⚠️ **Security Notice**: This is a basic implementation. For production use:
- Implement password encoding (BCrypt)
- Add Spring Security for authentication/authorization
- Use JWT tokens for session management
- Add CORS configuration for specific origins
- Implement rate limiting

## Testing with cURL or Postman

### Example: Register a user
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "123456"
  }'
```

### Example: Create a course
```bash
curl -X POST http://localhost:8080/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Spring Boot Mastery",
    "description": "Complete guide to Spring Boot"
  }'
```

### Example: Add a resource
```bash
curl -X POST http://localhost:8080/api/resources \
  -H "Content-Type: application/json" \
  -d '{
    "courseId": 1,
    "type": "note",
    "content": "Chapter 1: Introduction to Spring Boot"
  }'
```

### Example: Fetch course resources
```bash
curl http://localhost:8080/api/resources/course/1
```

## Development

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

### Dependencies
All dependencies are managed via Maven in `pom.xml`.

## License
MIT License
