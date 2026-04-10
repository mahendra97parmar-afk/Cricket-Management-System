# Cricket Management System - Complete Tables & Schema Reference

## 📊 Database Tables (Collections) Reference

---

## Table 1: Players Collection

### Schema Structure

| Field Name | Data Type | Description | Required | Default |
|------------|-----------|-------------|----------|---------|
| _id | ObjectId | MongoDB auto-generated ID | Yes | Auto |
| id | String (UUID) | Application unique identifier | Yes | UUID |
| name | String | Player full name | Yes | - |
| role | Enum String | batsman, bowler, all-rounder, wicket-keeper | Yes | - |
| team_id | String (UUID) | Reference to team ID | No | null |
| team_name | String | Denormalized team name | No | null |
| age | Integer | Player age | No | null |
| stats.matches | Integer | Total matches played | No | 0 |
| stats.runs | Integer | Total runs scored | No | 0 |
| stats.wickets | Integer | Total wickets taken | No | 0 |
| stats.catches | Integer | Total catches | No | 0 |
| stats.batting_average | Float | Batting average | No | 0.0 |
| stats.strike_rate | Float | Strike rate | No | 0.0 |
| stats.economy_rate | Float | Economy rate | No | 0.0 |
| created_at | DateTime | Record creation timestamp | Yes | UTC Now |

### Sample Data

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "name": "Virat Kohli",
  "role": "batsman",
  "team_id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "team_name": "Mumbai Indians",
  "age": 35,
  "stats": {
    "matches": 250,
    "runs": 12500,
    "wickets": 0,
    "catches": 120,
    "batting_average": 52.5,
    "strike_rate": 138.2,
    "economy_rate": 0.0
  },
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

### Constraints & Validation

- `id`: Unique, Non-null, UUID format
- `role`: Must be one of: "batsman", "bowler", "all-rounder", "wicket-keeper"
- `name`: Non-empty string, max 100 characters
- `age`: If provided, must be between 15 and 50
- `stats.*`: All numeric values must be non-negative

### Indexes

```javascript
db.players.createIndex({ "id": 1 }, { unique: true })
db.players.createIndex({ "team_id": 1 })
db.players.createIndex({ "role": 1 })
```

---

## Table 2: Teams Collection

### Schema Structure

| Field Name | Data Type | Description | Required | Default |
|------------|-----------|-------------|----------|---------|
| _id | ObjectId | MongoDB auto-generated ID | Yes | Auto |
| id | String (UUID) | Application unique identifier | Yes | UUID |
| name | String | Team name | Yes | - |
| captain_id | String (UUID) | Reference to captain player ID | No | null |
| captain_name | String | Denormalized captain name | No | null |
| player_ids | Array[String] | Array of player UUIDs | No | [] |
| matches_played | Integer | Total matches played | No | 0 |
| wins | Integer | Total wins | No | 0 |
| losses | Integer | Total losses | No | 0 |
| draws | Integer | Total draws | No | 0 |
| created_at | DateTime | Record creation timestamp | Yes | UTC Now |

### Sample Data

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "name": "Mumbai Indians",
  "captain_id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "captain_name": "Rohit Sharma",
  "player_ids": [
    "a1b2c3d4-e5f6-7890-1234-567890abcdef",
    "b2c3d4e5-f6g7-8901-2345-678901bcdefg",
    "c3d4e5f6-g7h8-9012-3456-789012cdefgh"
  ],
  "matches_played": 14,
  "wins": 9,
  "losses": 5,
  "draws": 0,
  "created_at": "2024-01-10T08:00:00.000Z"
}
```

### Constraints & Validation

- `id`: Unique, Non-null, UUID format
- `name`: Non-empty string, max 100 characters, unique
- `captain_id`: Must reference valid player ID if provided
- `player_ids`: Array of valid UUID strings
- `matches_played`, `wins`, `losses`, `draws`: Non-negative integers
- Business rule: `wins + losses + draws = matches_played`

### Indexes

```javascript
db.teams.createIndex({ "id": 1 }, { unique: true })
db.teams.createIndex({ "name": 1 }, { unique: true })
db.teams.createIndex({ "captain_id": 1 })
```

---

## Table 3: Matches Collection

### Schema Structure

| Field Name | Data Type | Description | Required | Default |
|------------|-----------|-------------|----------|---------|
| _id | ObjectId | MongoDB auto-generated ID | Yes | Auto |
| id | String (UUID) | Application unique identifier | Yes | UUID |
| team1_id | String (UUID) | First team reference | Yes | - |
| team1_name | String | First team name | Yes | - |
| team2_id | String (UUID) | Second team reference | Yes | - |
| team2_name | String | Second team name | Yes | - |
| venue | String | Match venue/location | Yes | - |
| match_date | DateTime | Match date and time | Yes | - |
| status | Enum String | scheduled, live, completed | Yes | scheduled |
| team1_score.runs | Integer | Team 1 runs scored | No | 0 |
| team1_score.wickets | Integer | Team 1 wickets lost | No | 0 |
| team1_score.overs | Float | Team 1 overs played | No | 0.0 |
| team2_score.runs | Integer | Team 2 runs scored | No | 0 |
| team2_score.wickets | Integer | Team 2 wickets lost | No | 0 |
| team2_score.overs | Float | Team 2 overs played | No | 0.0 |
| winner_id | String (UUID) | Winning team reference | No | null |
| winner_name | String | Winning team name | No | null |
| tournament_id | String (UUID) | Tournament reference | No | null |
| created_at | DateTime | Record creation timestamp | Yes | UTC Now |

### Sample Data

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "id": "m1m2m3m4-m5m6-7890-1234-567890match1",
  "team1_id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "team1_name": "Mumbai Indians",
  "team2_id": "t2t3t4t5-t6t7-8901-2345-678901team2",
  "team2_name": "Chennai Super Kings",
  "venue": "Wankhede Stadium, Mumbai",
  "match_date": "2024-04-15T19:30:00.000Z",
  "status": "completed",
  "team1_score": {
    "runs": 185,
    "wickets": 7,
    "overs": 20.0
  },
  "team2_score": {
    "runs": 182,
    "wickets": 9,
    "overs": 20.0
  },
  "winner_id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "winner_name": "Mumbai Indians",
  "tournament_id": "tn1tn2tn3-tn4tn5-6789-0123-456789tourn1",
  "created_at": "2024-04-01T10:00:00.000Z"
}
```

### Constraints & Validation

- `id`: Unique, Non-null, UUID format
- `status`: Must be one of: "scheduled", "live", "completed"
- `team1_id` ≠ `team2_id` (teams must be different)
- `winner_id`: Must be either `team1_id` or `team2_id` if status is "completed"
- `wickets`: Must be between 0 and 10
- `overs`: Must be between 0 and 50 (or match format limit)
- `runs`: Non-negative integer

### Indexes

```javascript
db.matches.createIndex({ "id": 1 }, { unique: true })
db.matches.createIndex({ "status": 1 })
db.matches.createIndex({ "match_date": -1 })
db.matches.createIndex({ "tournament_id": 1 })
db.matches.createIndex({ "team1_id": 1, "team2_id": 1 })
```

---

## Table 4: Tournaments Collection

### Schema Structure

| Field Name | Data Type | Description | Required | Default |
|------------|-----------|-------------|----------|---------|
| _id | ObjectId | MongoDB auto-generated ID | Yes | Auto |
| id | String (UUID) | Application unique identifier | Yes | UUID |
| name | String | Tournament name | Yes | - |
| start_date | DateTime | Tournament start date | Yes | - |
| end_date | DateTime | Tournament end date | Yes | - |
| team_ids | Array[String] | Participating team UUIDs | No | [] |
| match_ids | Array[String] | Tournament match UUIDs | No | [] |
| status | Enum String | upcoming, ongoing, completed | Yes | upcoming |
| created_at | DateTime | Record creation timestamp | Yes | UTC Now |

### Sample Data

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439014"),
  "id": "tn1tn2tn3-tn4tn5-6789-0123-456789tourn1",
  "name": "IPL 2024",
  "start_date": "2024-03-22T00:00:00.000Z",
  "end_date": "2024-05-26T00:00:00.000Z",
  "team_ids": [
    "t1t2t3t4-t5t6-7890-1234-567890team1",
    "t2t3t4t5-t6t7-8901-2345-678901team2",
    "t3t4t5t6-t7t8-9012-3456-789012team3"
  ],
  "match_ids": [
    "m1m2m3m4-m5m6-7890-1234-567890match1",
    "m2m3m4m5-m6m7-8901-2345-678901match2"
  ],
  "status": "ongoing",
  "created_at": "2024-01-05T12:00:00.000Z"
}
```

### Constraints & Validation

- `id`: Unique, Non-null, UUID format
- `name`: Non-empty string, max 200 characters
- `start_date` < `end_date` (start must be before end)
- `status`: Must be one of: "upcoming", "ongoing", "completed"
- Status logic:
  - "upcoming": current_date < start_date
  - "ongoing": start_date ≤ current_date ≤ end_date
  - "completed": current_date > end_date

### Indexes

```javascript
db.tournaments.createIndex({ "id": 1 }, { unique: true })
db.tournaments.createIndex({ "name": 1 })
db.tournaments.createIndex({ "status": 1 })
db.tournaments.createIndex({ "start_date": 1 })
```

---

## Relationships Summary Table

| From Collection | To Collection | Relationship Type | Foreign Key Field | Description |
|-----------------|---------------|-------------------|-------------------|-------------|
| Players | Teams | Many-to-One | player.team_id | Each player belongs to one team |
| Teams | Players | One-to-Many | team.player_ids[] | Each team has many players |
| Teams | Players | One-to-One | team.captain_id | Each team has one captain |
| Matches | Teams | Many-to-One | match.team1_id | Each match has team 1 |
| Matches | Teams | Many-to-One | match.team2_id | Each match has team 2 |
| Matches | Teams | Many-to-One | match.winner_id | Each match may have a winner |
| Matches | Tournaments | Many-to-One | match.tournament_id | Each match may belong to tournament |
| Tournaments | Teams | Many-to-Many | tournament.team_ids[] | Tournaments have multiple teams |
| Tournaments | Matches | One-to-Many | tournament.match_ids[] | Tournaments have multiple matches |

---

## API Endpoints Reference Table

### Player Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| GET | /api/players | - | Array[Player] | Get all players |
| GET | /api/players/{id} | - | Player | Get player by ID |
| POST | /api/players | PlayerCreate | Player | Create new player |
| PUT | /api/players/{id} | PlayerUpdate | Player | Update player |
| DELETE | /api/players/{id} | - | Message | Delete player |

### Team Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| GET | /api/teams | - | Array[Team] | Get all teams |
| GET | /api/teams/{id} | - | Team | Get team by ID |
| POST | /api/teams | TeamCreate | Team | Create new team |
| PUT | /api/teams/{id} | TeamUpdate | Team | Update team |
| DELETE | /api/teams/{id} | - | Message | Delete team |
| POST | /api/teams/{team_id}/players/{player_id} | - | Message | Add player to team |

### Match Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| GET | /api/matches | - | Array[Match] | Get all matches |
| GET | /api/matches/{id} | - | Match | Get match by ID |
| POST | /api/matches | MatchCreate | Match | Create new match |
| PUT | /api/matches/{id} | MatchUpdate | Match | Update match/score |
| DELETE | /api/matches/{id} | - | Message | Delete match |

### Tournament Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| GET | /api/tournaments | - | Array[Tournament] | Get all tournaments |
| GET | /api/tournaments/{id} | - | Tournament | Get tournament by ID |
| POST | /api/tournaments | TournamentCreate | Tournament | Create new tournament |

### Statistics Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| GET | /api/stats/dashboard | - | DashboardStats | Get dashboard statistics |

---

## Request/Response Examples

### Create Player Request

```json
POST /api/players
Content-Type: application/json

{
  "name": "Virat Kohli",
  "role": "batsman",
  "team_id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "age": 35
}
```

### Create Player Response

```json
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "name": "Virat Kohli",
  "role": "batsman",
  "team_id": "t1t2t3t4-t5t6-7890-1234-567890team1",
  "team_name": "Mumbai Indians",
  "age": 35,
  "stats": {
    "matches": 0,
    "runs": 0,
    "wickets": 0,
    "catches": 0,
    "batting_average": 0.0,
    "strike_rate": 0.0,
    "economy_rate": 0.0
  },
  "created_at": "2024-04-10T10:30:00.000Z"
}
```

### Update Match Score Request

```json
PUT /api/matches/{match_id}
Content-Type: application/json

{
  "status": "completed",
  "team1_score": {
    "runs": 185,
    "wickets": 7,
    "overs": 20.0
  },
  "team2_score": {
    "runs": 182,
    "wickets": 9,
    "overs": 20.0
  },
  "winner_id": "t1t2t3t4-t5t6-7890-1234-567890team1"
}
```

### Dashboard Stats Response

```json
GET /api/stats/dashboard

{
  "total_players": 10,
  "total_teams": 2,
  "total_matches": 2,
  "live_matches": 0,
  "top_batsmen": [
    {
      "name": "Virat Kohli",
      "stats": {
        "runs": 12500,
        "matches": 250,
        "batting_average": 52.5
      }
    }
  ],
  "top_bowlers": [
    {
      "name": "Jasprit Bumrah",
      "stats": {
        "wickets": 320,
        "matches": 180,
        "economy_rate": 7.2
      }
    }
  ],
  "recent_matches": [...]
}
```

---

## Field Type Reference

| Type | MongoDB Type | Python Type | JavaScript Type | Example |
|------|--------------|-------------|-----------------|---------|
| UUID | String | str | string | "a1b2c3d4-e5f6-7890-1234-567890abcdef" |
| String | String | str | string | "Virat Kohli" |
| Integer | Int32/Int64 | int | number | 35 |
| Float | Double | float | number | 52.5 |
| Boolean | Boolean | bool | boolean | true |
| DateTime | Date | datetime | Date | "2024-04-10T10:30:00.000Z" |
| Array | Array | list | Array | ["id1", "id2"] |
| Object | Object | dict | Object | {"runs": 100} |
| ObjectId | ObjectId | ObjectId | - | ObjectId("507f1f77bcf86cd799439011") |

---

## Status/Enum Values Reference

### Player Roles
- `batsman` - Batting specialist
- `bowler` - Bowling specialist
- `all-rounder` - Both batting and bowling
- `wicket-keeper` - Wicket-keeping specialist

### Match Status
- `scheduled` - Match scheduled but not started
- `live` - Match currently in progress
- `completed` - Match finished

### Tournament Status
- `upcoming` - Tournament not yet started
- `ongoing` - Tournament in progress
- `completed` - Tournament finished

---

## Common Queries Reference

### Find Players by Team
```javascript
db.players.find({ "team_id": "team-uuid" }, { "_id": 0 })
```

### Find Top Batsmen
```javascript
db.players.find({}, { "_id": 0, "name": 1, "stats": 1 })
  .sort({ "stats.runs": -1 })
  .limit(5)
```

### Find Live Matches
```javascript
db.matches.find({ "status": "live" }, { "_id": 0 })
```

### Count Players in Team
```javascript
db.players.countDocuments({ "team_id": "team-uuid" })
```

### Find Upcoming Matches
```javascript
db.matches.find({
  "status": "scheduled",
  "match_date": { "$gt": new Date() }
}, { "_id": 0 })
  .sort({ "match_date": 1 })
```

---

**Document Created:** April 10, 2026  
**Version:** 1.0.0  
**Status:** Complete Reference Guide

**Usage:** Use this document as a quick reference for all database tables, schemas, relationships, and API endpoints in your Cricket Management System college project.
