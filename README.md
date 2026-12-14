# DeployLog
A small release tracker: log deployments and see the last good version of each service.

## Features
- Log a service, version and environment
- Mark a deployment as success, failed or rolled back
- See the last successful version per service and environment
- Server-side validation and error messages

## Tech stack
MongoDB, Express 5, React 18 (Vite), Node.js

## Architecture
React -> /api/deployments -> Express routes -> Mongoose -> MongoDB

## Setup and run
Needs Node.js 20 or later and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    cd client && npm install && npm run dev    # second terminal

Open http://localhost:5173

## API
GET /api/deployments, GET /api/deployments/last-good,
POST /api/deployments, PATCH /api/deployments/:id

## Testing
TODO: list only what you actually tested.

## Screenshots
TODO

## AI development experience
TODO: which tools you used, including Code0 and any other AI help.

## Code0 tasks (3-5)
TODO: prompt, result, what you verified, outcome.

## Known limitations
No login, pagination or automated tests.
