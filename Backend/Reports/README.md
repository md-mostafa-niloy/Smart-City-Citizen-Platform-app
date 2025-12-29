# Reports Service

This is a microservice for handling reports in the Smart City Citizen Platform. It provides APIs for managing and processing various types of reports from citizens.

## Features

- RESTful API endpoints for report management
- MongoDB database integration
- JWT authentication support
- Input validation using express-validator
- CORS enabled
- Cookie parsing support
- Request logging with Morgan

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn package manager

## Installation

1. Clone the repository
2. Navigate to the Reports service directory:
```bash
cd Backend/Reports
```

3. Install dependencies:
```bash
npm install
```

4. Create a `.env` file in the root directory with the following variables:
```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Project Structure

```
Reports/
├── controllers/     # Request handlers
├── db/             # Database configuration
├── model/          # MongoDB models
├── routers/        # Route definitions
├── services/       # Business logic
├── Validators/     # Input validation schemas
├── app.js          # Express application setup
├── server.js       # Server entry point
└── package.json    # Project dependencies
```

## Dependencies

- express: Web framework
- mongoose: MongoDB ODM
- cors: Cross-origin resource sharing
- cookie-parser: Cookie parsing middleware
- morgan: HTTP request logger
- jsonwebtoken: JWT authentication
- express-validator: Input validation
- dotenv: Environment variable management
- axios: HTTP client

## API Endpoints

The service exposes the following endpoints for report management:

### Create a New Report
- **POST** `/create-report`
- **Description**: Creates a new report in the system
- **Request Body**:
```json
{
    "title": "Street Light Issue",
    "description": "Street light not working on Main Street between 5th and 6th Avenue"
}
```
- **Response** (200 OK):
```json
{
    "success": true,
    "data": {
        "id": "report_id",
        "title": "Street Light Issue",
        "description": "Street light not working on Main Street between 5th and 6th Avenue",
        "status": "pending",
        "createdAt": "2024-04-29T12:00:00.000Z"
    }
}
```

### Get All Reports
- **GET** `/get-all-reports`
- **Description**: Retrieves all reports from the system
- **Response** (200 OK):
```json
{
    "success": true,
    "data": [
        {
            "id": "report_id_1",
            "title": "Street Light Issue",
            "description": "Street light not working",
            "status": "pending",
            "createdAt": "2024-04-29T12:00:00.000Z"
        },
        {
            "id": "report_id_2",
            "title": "Garbage Collection",
            "description": "Regular garbage collection missed",
            "status": "in_progress",
            "createdAt": "2024-04-29T11:00:00.000Z"
        }
    ]
}
```

### Get Pending Reports
- **GET** `/get-pending-reports`
- **Description**: Retrieves all reports with 'pending' status
- **Response** (200 OK):
```json
{
    "success": true,
    "data": [
        {
            "id": "report_id_1",
            "title": "Street Light Issue",
            "description": "Street light not working",
            "status": "pending",
            "createdAt": "2024-04-29T12:00:00.000Z"
        }
    ]
}
```

### Get Progress Reports
- **GET** `/get-progress-reports`
- **Description**: Retrieves all reports with 'in_progress' status
- **Response** (200 OK):
```json
{
    "success": true,
    "data": [
        {
            "id": "report_id_2",
            "title": "Garbage Collection",
            "description": "Regular garbage collection missed",
            "status": "in_progress",
            "createdAt": "2024-04-29T11:00:00.000Z"
        }
    ]
}
```

### Get Resolved Reports
- **GET** `/get-resolved-reports`
- **Description**: Retrieves all reports with 'resolved' status
- **Response** (200 OK):
```json
{
    "success": true,
    "data": [
        {
            "id": "report_id_3",
            "title": "Water Leak",
            "description": "Water leak in the park",
            "status": "resolved",
            "createdAt": "2024-04-29T10:00:00.000Z",
            "resolvedAt": "2024-04-29T14:00:00.000Z"
        }
    ]
}
```

### Update Report Status
- **PUT** `/update-report-status/:id`
- **Description**: Updates the status of a specific report
- **URL Parameters**: 
  - `id`: Report ID
- **Request Body**:
```json
{
    "status": "in_progress"
}
```
- **Response** (200 OK):
```json
{
    "success": true,
    "data": {
        "id": "report_id_1",
        "title": "Street Light Issue",
        "description": "Street light not working",
        "status": "in_progress",
        "updatedAt": "2024-04-29T13:00:00.000Z"
    }
}
```

## Running the Service

To start the service in development mode:

```bash
npm start
```

## Error Handling

The service implements proper error handling with appropriate HTTP status codes and error messages.

Common error responses:
- 400 Bad Request: Invalid input data
- 404 Not Found: Report not found
- 500 Internal Server Error: Server-side errors

## Security

- CORS protection
- JWT authentication
- Input validation
- Secure cookie handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC 