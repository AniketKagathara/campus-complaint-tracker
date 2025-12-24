# CTC API Documentation

This document outlines the API endpoints and usage for Campus Complaint Tracker.

## Base URL

```
https://your-project.supabase.co/rest/v1
```

## Authentication

All requests require the Supabase Anon Key in the header:

```
apikey: YOUR_SUPABASE_ANON_KEY
Authorization: Bearer SESSION_TOKEN (for authenticated requests)
```

## Data Models

### Student
```json
{
  "id": "uuid",
  "email": "string",
  "enrollment_number": "string",
  "full_name": "string",
  "phone_number": "string",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Complaint
```json
{
  "id": "uuid",
  "student_id": "uuid",
  "category_id": "uuid",
  "title": "string",
  "description": "string",
  "file_url": "string",
  "status": "open|under-review|resolved",
  "priority": "low|medium|high",
  "assigned_to": "uuid",
  "response_text": "string",
  "response_date": "timestamp",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Admin
```json
{
  "id": "uuid",
  "username": "string",
  "email": "string",
  "full_name": "string",
  "department": "string",
  "password_hash": "string",
  "is_active": "boolean",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

## Endpoints

### Students

#### Create Student
```
POST /students
Content-Type: application/json

{
  "email": "student@college.edu",
  "enrollment_number": "STU001",
  "full_name": "John Doe",
  "phone_number": "9876543210"
}
```

#### Get Student by ID
```
GET /students?id=eq.UUID_HERE

Response:
{
  "id": "uuid",
  "email": "student@college.edu",
  ...
}
```

#### Update Student
```
PATCH /students?id=eq.UUID_HERE
Content-Type: application/json

{
  "full_name": "Jane Doe",
  "phone_number": "9876543211"
}
```

### Complaints

#### Create Complaint
```
POST /complaints
Content-Type: application/json
Authorization: Bearer SESSION_TOKEN

{
  "student_id": "uuid",
  "category_id": "uuid",
  "title": "Cafeteria Cleanliness",
  "description": "The cafeteria needs cleaning",
  "priority": "high"
}
```

#### Get All Complaints (Admin only)
```
GET /complaints

Query Parameters:
- status=eq.open
- category_id=eq.UUID
- order=created_at.desc
```

#### Get Student's Complaints
```
GET /complaints?student_id=eq.UUID_HERE

Response:
[
  {
    "id": "uuid",
    "title": "...",
    "status": "open",
    ...
  }
]
```

#### Update Complaint Status
```
PATCH /complaints?id=eq.UUID_HERE
Content-Type: application/json

{
  "status": "under-review",
  "response_text": "We are looking into this...",
  "assigned_to": "admin_uuid"
}
```

### Categories

#### Get All Categories
```
GET /complaint_categories?is_active=eq.true
```

### Statistics

#### Get Complaint Stats
```
GET /complaints?select=status
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid request",
  "error": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "message": "Authentication required",
  "error": "Missing or invalid token"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied",
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found",
  "error": "The requested resource does not exist"
}
```

### 500 Server Error
```json
{
  "message": "Internal server error",
  "error": "An unexpected error occurred"
}
```

## Usage Examples

### JavaScript

```javascript
// Get all complaints (Admin)
const { data, error } = await ctcAPI.getAllComplaints()

// Create a complaint (Student)
const complaintData = {
  student_id: "student-uuid",
  category_id: "category-uuid",
  title: "Broken Chair",
  description: "Chair in library is broken",
  priority: "medium"
}
const { data, error } = await ctcAPI.createComplaint(complaintData)

// Update complaint status (Admin)
const { data, error } = await ctcAPI.updateComplaintStatus(
  "complaint-uuid",
  "under-review",
  "We are investigating this issue"
)

// Get student profile
const { data, error } = await ctcAPI.getStudentProfile("student-uuid")
```

## Rate Limiting

- 300 requests per minute per IP for public endpoints
- 600 requests per minute per authenticated user

## Webhooks

Supabase provides realtime capabilities. Subscribe to changes:

```javascript
const subscription = supabase
  .from("complaints")
  .on("*", (payload) => {
    console.log("Change received!", payload)
  })
  .subscribe()
```

## Best Practices

1. Always validate input before sending requests
2. Handle errors gracefully
3. Cache responses when appropriate
4. Use pagination for large datasets
5. Store auth tokens securely
6. Never expose sensitive credentials in frontend code

## Support

For API issues, check Supabase documentation or contact support.
