# Cricket Management System - Architecture & Flow Diagram

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                  (React Frontend - Port 3000)                   │
└───────────────┬─────────────────────────────────────────────────┘
                │
                │ HTTPS Requests
                │ (REACT_APP_BACKEND_URL)
                ↓
┌─────────────────────────────────────────────────────────────────┐
│                     KUBERNETES INGRESS                          │
│              Routes /api/* to Backend (8001)                    │
│              Routes /* to Frontend (3000)                       │
└───────────────┬─────────────────────────────────────────────────┘
                │
                ↓
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND API LAYER                          │
│                  (FastAPI - Port 8001)                          │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  API Routes (20+ endpoints)                             │  │
│  │  ├── /api/players (GET, POST, PUT, DELETE)             │  │
│  │  ├── /api/teams (GET, POST, PUT, DELETE)               │  │
│  │  ├── /api/matches (GET, POST, PUT, DELETE)             │  │
│  │  ├── /api/tournaments (GET, POST, PUT, DELETE)         │  │
│  │  └── /api/stats/dashboard (GET)                        │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Pydantic Models (Data Validation)                      │  │
│  │  ├── Player, PlayerCreate, PlayerUpdate                 │  │
│  │  ├── Team, TeamCreate, TeamUpdate                       │  │
│  │  ├── Match, MatchCreate, MatchUpdate                    │  │
│  │  └── Tournament, TournamentCreate                       │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────┬─────────────────────────────────────────────────┘
                │
                │ MongoDB Connection
                │ (Motor - Async Driver)
                ↓
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                            │
│                    (MongoDB - Port 27017)                       │
│                                                                 │
│  Collections:                                                   │
│  ├── players (10 documents)                                    │
│  ├── teams (2 documents)                                       │
│  ├── matches (2 documents)                                     │
│  └── tournaments (1 document)                                  │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagram

### Example: Creating a New Player

```
┌──────────┐      ┌───────────────┐      ┌──────────┐      ┌──────────┐
│  User    │      │   Frontend    │      │  Backend │      │ MongoDB  │
│ (Browser)│      │   (React)     │      │ (FastAPI)│      │          │
└────┬─────┘      └───────┬───────┘      └────┬─────┘      └────┬─────┘
     │                    │                   │                  │
     │ 1. Click "Add      │                   │                  │
     │    Player"         │                   │                  │
     │────────────────────>                   │                  │
     │                    │                   │                  │
     │ 2. Fill Form &     │                   │                  │
     │    Submit          │                   │                  │
     │────────────────────>                   │                  │
     │                    │                   │                  │
     │                    │ 3. POST /api/     │                  │
     │                    │    players        │                  │
     │                    │    {name, role}   │                  │
     │                    │──────────────────>│                  │
     │                    │                   │                  │
     │                    │                   │ 4. Validate      │
     │                    │                   │    with Pydantic │
     │                    │                   │                  │
     │                    │                   │ 5. INSERT        │
     │                    │                   │    document      │
     │                    │                   │─────────────────>│
     │                    │                   │                  │
     │                    │                   │ 6. Confirm       │
     │                    │                   │    insertion     │
     │                    │                   │<─────────────────│
     │                    │                   │                  │
     │                    │ 7. Return Player  │                  │
     │                    │    object         │                  │
     │                    │<──────────────────│                  │
     │                    │                   │                  │
     │ 8. Update UI       │                   │                  │
     │    Show Toast      │                   │                  │
     │<───────────────────│                   │                  │
     │                    │                   │                  │
     │ 9. Display new     │                   │                  │
     │    player in grid  │                   │                  │
     │<───────────────────│                   │                  │
```

## 🗂️ Frontend Component Hierarchy

```
App.js (Root)
│
├── Sidebar.js (Navigation)
│   └── Navigation Links
│       ├── Dashboard
│       ├── Players
│       ├── Teams
│       ├── Matches
│       ├── Tournaments
│       └── Statistics
│
└── React Router
    └── Routes
        │
        ├── / → Dashboard.js
        │   ├── Stat Cards (4)
        │   ├── Top Batsmen Chart (Recharts BarChart)
        │   ├── Top Bowlers Chart (Recharts BarChart)
        │   └── Recent Matches List
        │
        ├── /players → Players.js
        │   ├── Search Bar
        │   ├── Add Player Button → Dialog
        │   │   └── Form (name, role, team, age)
        │   └── Player Grid
        │       └── Player Cards (Edit, Delete)
        │
        ├── /teams → Teams.js
        │   ├── Search Bar
        │   ├── Add Team Button → Dialog
        │   │   └── Form (name, captain)
        │   └── Team Grid
        │       └── Team Cards
        │           ├── Stats Display
        │           ├── Squad List
        │           └── Add Player Button
        │
        ├── /matches → Matches.js
        │   ├── Search Bar
        │   ├── Schedule Match Button → Dialog
        │   │   └── Form (teams, venue, date)
        │   └── Match List
        │       └── Match Cards
        │           ├── Status Badge
        │           ├── Score Display
        │           └── Update Score Button → Dialog
        │               └── Score Form (runs, wickets, overs)
        │
        ├── /tournaments → Tournaments.js
        │   ├── Create Tournament Button → Dialog
        │   │   └── Form (name, dates)
        │   └── Tournament Grid
        │       └── Tournament Cards
        │           ├── Status Badge
        │           ├── Dates Display
        │           └── Match Count
        │
        └── /statistics → Statistics.js
            └── Coming Soon Message
```

## 📊 Data Model Relationships

```
┌──────────────┐
│  Tournament  │
│              │
│ - id         │
│ - name       │
│ - dates      │
│ - team_ids[] │◄──────┐
│ - match_ids[]│◄──┐   │
└──────────────┘   │   │
                   │   │
                   │   │
┌──────────────┐   │   │
│    Match     │   │   │
│              │   │   │
│ - id         │───┘   │
│ - team1_id   │───────┼──┐
│ - team2_id   │───────┼──┼──┐
│ - scores     │       │  │  │
│ - winner_id  │       │  │  │
│ - status     │       │  │  │
└──────────────┘       │  │  │
                       │  │  │
                       │  │  │
┌──────────────┐       │  │  │
│     Team     │       │  │  │
│              │       │  │  │
│ - id         │◄──────┴──┘  │
│ - name       │              │
│ - captain_id │──┐           │
│ - player_ids[]│◄─┼──┐       │
│ - stats      │  │  │       │
└──────────────┘  │  │       │
                  │  │       │
                  │  │       │
┌──────────────┐  │  │       │
│    Player    │  │  │       │
│              │  │  │       │
│ - id         │◄─┘  │       │
│ - name       │     │       │
│ - role       │     │       │
│ - team_id    │─────┘       │
│ - stats      │             │
└──────────────┘             │
        ▲                    │
        └────────────────────┘
```

## 🎨 UI Component Structure

```
┌────────────────────────────────────────────────────────────┐
│                        App Container                       │
│  ┌──────────────┐  ┌──────────────────────────────────┐  │
│  │   Sidebar    │  │        Main Content Area         │  │
│  │              │  │                                  │  │
│  │  Logo        │  │  ┌────────────────────────────┐ │  │
│  │              │  │  │     Page Header            │ │  │
│  │  Dashboard   │  │  │  - Title (Barlow Condensed)│ │  │
│  │  Players     │  │  │  - Subtitle                │ │  │
│  │  Teams       │  │  │  - Action Button           │ │  │
│  │  Matches     │  │  └────────────────────────────┘ │  │
│  │  Tournaments │  │                                  │  │
│  │  Statistics  │  │  ┌────────────────────────────┐ │  │
│  │              │  │  │     Search/Filter Bar      │ │  │
│  │              │  │  └────────────────────────────┘ │  │
│  │              │  │                                  │  │
│  │              │  │  ┌────────────────────────────┐ │  │
│  │              │  │  │                            │ │  │
│  │              │  │  │     Content Grid/List      │ │  │
│  │              │  │  │   (Cards, Tables, Charts)  │ │  │
│  │              │  │  │                            │ │  │
│  │              │  │  │                            │ │  │
│  │              │  │  └────────────────────────────┘ │  │
│  └──────────────┘  └──────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

## 🔐 API Request Flow

### GET Request (Fetch Players)
```
Browser                    Frontend                  Backend                MongoDB
   │                          │                        │                     │
   │  User visits             │                        │                     │
   │  /players page           │                        │                     │
   │──────────────────────────>                        │                     │
   │                          │                        │                     │
   │                          │  useEffect() triggers  │                     │
   │                          │  fetchPlayers()        │                     │
   │                          │                        │                     │
   │                          │  axios.get(            │                     │
   │                          │    /api/players        │                     │
   │                          │  )                     │                     │
   │                          │───────────────────────>│                     │
   │                          │                        │                     │
   │                          │                        │  db.players.find()  │
   │                          │                        │  .to_list(1000)     │
   │                          │                        │────────────────────>│
   │                          │                        │                     │
   │                          │                        │  [Player documents] │
   │                          │                        │<────────────────────│
   │                          │                        │                     │
   │                          │  [{players}]           │  Exclude _id        │
   │                          │<───────────────────────│  Parse timestamps   │
   │                          │                        │                     │
   │  setPlayers(data)        │                        │                     │
   │  Re-render with data     │                        │                     │
   │<─────────────────────────│                        │                     │
```

### POST Request (Create Match)
```
Browser                    Frontend                  Backend                MongoDB
   │                          │                        │                     │
   │  Fill match form         │                        │                     │
   │  Click "Schedule"        │                        │                     │
   │──────────────────────────>                        │                     │
   │                          │                        │                     │
   │                          │  axios.post(           │                     │
   │                          │    /api/matches,       │                     │
   │                          │    {team1_id,          │                     │
   │                          │     team2_id,          │                     │
   │                          │     venue,             │                     │
   │                          │     date}              │                     │
   │                          │  )                     │                     │
   │                          │───────────────────────>│                     │
   │                          │                        │                     │
   │                          │                        │  Validate input     │
   │                          │                        │  Get team names     │
   │                          │                        │  Create Match obj   │
   │                          │                        │                     │
   │                          │                        │  db.matches         │
   │                          │                        │    .insert_one()    │
   │                          │                        │────────────────────>│
   │                          │                        │                     │
   │                          │                        │  {acknowledged:true}│
   │                          │                        │<────────────────────│
   │                          │                        │                     │
   │                          │  {Match object}        │                     │
   │                          │<───────────────────────│                     │
   │                          │                        │                     │
   │  toast.success()         │                        │                     │
   │  Close dialog            │                        │                     │
   │  Refresh match list      │                        │                     │
   │<─────────────────────────│                        │                     │
```

## 🎯 State Management Flow

```
Component State (useState)
        │
        ├─── players: []        ← Fetched from API
        ├─── teams: []          ← Fetched from API
        ├─── matches: []        ← Fetched from API
        ├─── tournaments: []    ← Fetched from API
        ├─── loading: true      ← UI state
        ├─── searchTerm: ""     ← User input
        ├─── isDialogOpen: false← UI state
        └─── formData: {}       ← Form state
                │
                ↓
        useEffect Triggers
                │
                ↓
        API Call (axios)
                │
                ↓
        Update State
                │
                ↓
        Re-render UI
```

## 🌊 User Journey Map

### Journey: Schedule a Match
```
1. Dashboard
   │
   └─> Click "Matches" in sidebar
       │
       └─> Matches Page Loads
           │
           ├─> View existing matches
           │
           └─> Click "Schedule Match" button
               │
               └─> Dialog Opens
                   │
                   ├─> Select Team 1 (dropdown)
                   ├─> Select Team 2 (dropdown)
                   ├─> Enter Venue (text input)
                   ├─> Select Date/Time (datetime input)
                   │
                   └─> Click "Schedule"
                       │
                       ├─> Validation check
                       ├─> API call to backend
                       ├─> Backend creates match
                       ├─> Success response
                       │
                       └─> UI Updates
                           ├─> Toast notification
                           ├─> Dialog closes
                           ├─> Match list refreshes
                           └─> New match appears
```

## 🔄 Component Lifecycle

```
Page Component Lifecycle:

Mount
  │
  ├─> constructor/initialization
  │   └─> Initialize state: data=[], loading=true
  │
  ├─> useEffect([])
  │   └─> Fetch data from API
  │       ├─> Call axios.get()
  │       ├─> Wait for response
  │       └─> Update state: data=[...], loading=false
  │
  └─> Render
      ├─> Show loading if loading=true
      ├─> Show empty state if data.length=0
      └─> Show data grid if data exists
          └─> Map over data and render cards

Update (User Action)
  │
  ├─> User clicks "Add" button
  │   └─> Open dialog (setIsOpen(true))
  │
  ├─> User fills form
  │   └─> Update formData state
  │
  ├─> User clicks "Submit"
  │   ├─> Call API (POST)
  │   ├─> Wait for response
  │   ├─> Show toast notification
  │   ├─> Close dialog
  │   └─> Refresh data (fetch again)
  │
  └─> Re-render with new data
```

---

**This architecture diagram provides a complete visual overview of your Cricket Management System!**
