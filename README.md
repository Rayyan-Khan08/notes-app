# Notes API

A minimal full-stack Notes webapp — Express + MySQL backend, with a plain
HTML/CSS/JS frontend served from the same app. Built as the app layer for a
VPC + Docker + CI/CD deployment project.

## Endpoints

| Method | Path         | Description        |
|--------|--------------|---------------------|
| GET    | /health      | Health check        |
| GET    | /notes       | List all notes      |
| GET    | /notes/:id   | Get one note        |
| POST   | /notes       | Create a note        |
| PUT    | /notes/:id   | Update a note        |
| DELETE | /notes/:id   | Delete a note        |

## Local setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create your `.env` file from the example:
   ```
   cp .env.example .env
   ```
   Fill in your local MySQL credentials.
3. Create the database and table:
   ```
   mysql -u root -p < sql/schema.sql
   ```
4. Run the app:
   ```
   npm start
   ```
   Or with auto-reload during development:
   ```
   npm run dev
   ```
5. Open the app in your browser:
   ```
   http://localhost:3000
   ```
   Or test the API directly:
   ```
   curl http://localhost:3000/health
   curl -X POST http://localhost:3000/notes -H "Content-Type: application/json" -d '{"title":"First note","content":"Hello world"}'
   curl http://localhost:3000/notes
   ```
