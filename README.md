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
Manual tests:
- Logged versions 1.0.0 and 1.1.0; "Last good" showed the newest successful one
- Marked 1.1.0 as failed; "Last good" returned to 1.0.0
- Submitted a blank service name; the request was rejected
- Confirmed records in MongoDB Compass
- Tested the environment filter

## Screenshots
![App](screenshots/app.png)
![Validation](screenshots/validation.png)
![Database](screenshots/database.png)

## AI development experience
I used an AI assistant (Claude) for the starter code and guidance, and Code0 for the tasks below.

## Code0 tasks
1. Environment filter: Code0 added a filter above History. I checked each option in the browser. Outcome: working.
2. Validation messages: Code0 added readable errors in the POST route. I tested blank inputs. Outcome: clearer messages.
3. Aggregation explanation: Code0 explained /last-good stage by stage. I compared it with the app's behaviour. Outcome: I understand the query.

## Known limitations
- No login, pagination or automated tests
- "Last good" uses the time a record was logged, not the version number