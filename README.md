# Task Management System

## Project Overview
A Task Management Application built using the MERN stack. It features a scalable MVC-based backend architecture and a responsive frontend user interface to handle your productivity needs.

## Features
* **Create Tasks**: Add new tasks with a title and description.
* **View Tasks**: Dynamically display all added tasks in a grid format.
* **Update Tasks**: Effortlessly update a task's status between "Pending" and "Completed" at the click of a button.
* **Delete Tasks**: Remove tasks completely from the interface and database.
* **Modern UI**: A premium dark-mode glassmorphism theme using custom CSS, offering a significantly enhanced aesthetic.

## Tech Stack
* **Frontend**: React (Functional Components + Hooks), Custom Vanilla CSS (Glassmorphism design)
* **Backend**: Node.js, Express.js
* **Database**: MongoDB (Mongoose Object Document Mapping)
* **API**: RESTful APIs mapping standard GET, POST, PUT, DELETE methods

## Setup Instructions

### Prerequisites
* [Node.js](https://nodejs.org/) installed on your machine.
* [MongoDB](https://www.mongodb.com/) running locally.

### Installation & Execution

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd <project-folder-name>
   ```

2. **Start the Backend server**:
   Open a new terminal from the root folder and run:
   ```bash
   cd backend
   npm install
   npm start 
   # You can also run using: npx nodemon server.js
   ```
   *The backend will now be running on http://localhost:5000*

3. **Start the Frontend application**:
   Open another terminal from the root folder and run:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   *The frontend will automatically open in your browser at http://localhost:3000*

## Screenshots

*(Make sure to upload actual screenshots of your running application to a `/screenshots` folder and link them below before submission!)*

`![Task Dashboard Demo](./screenshots/demo1.png)`

## API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Read and fetch all available tasks from the database. |
| POST | `/api/tasks` | Create a new task entry. |
| PUT | `/api/tasks/:id` | Update a specific task's status (by ID). |
| DELETE | `/api/tasks/:id` | Delete a specific task permanently (by ID). |
