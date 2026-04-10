# CRICKET MANAGEMENT SYSTEM - COMPLETE SOURCE CODE

## 📦 Complete Source Code Package

---

## BACKEND SOURCE CODE

### File 1: `/app/backend/server.py` (481 lines)

**Main FastAPI Application - Complete Backend Logic**

```python
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ==================== MODELS ====================

class PlayerStats(BaseModel):
    matches: int = 0
    runs: int = 0
    wickets: int = 0
    catches: int = 0
    batting_average: float = 0.0
    strike_rate: float = 0.0
    economy_rate: float = 0.0

class Player(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: Literal["batsman", "bowler", "all-rounder", "wicket-keeper"]
    team_id: Optional[str] = None
    team_name: Optional[str] = None
    age: Optional[int] = None
    stats: PlayerStats = Field(default_factory=PlayerStats)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PlayerCreate(BaseModel):
    name: str
    role: Literal["batsman", "bowler", "all-rounder", "wicket-keeper"]
    team_id: Optional[str] = None
    age: Optional[int] = None

class PlayerUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[Literal["batsman", "bowler", "all-rounder", "wicket-keeper"]] = None
    team_id: Optional[str] = None
    age: Optional[int] = None
    stats: Optional[PlayerStats] = None

class Team(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    captain_id: Optional[str] = None
    captain_name: Optional[str] = None
    player_ids: List[str] = Field(default_factory=list)
    matches_played: int = 0
    wins: int = 0
    losses: int = 0
    draws: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TeamCreate(BaseModel):
    name: str
    captain_id: Optional[str] = None

class TeamUpdate(BaseModel):
    name: Optional[str] = None
    captain_id: Optional[str] = None
    player_ids: Optional[List[str]] = None

class MatchScore(BaseModel):
    runs: int = 0
    wickets: int = 0
    overs: float = 0.0

class Match(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    team1_id: str
    team1_name: str
    team2_id: str
    team2_name: str
    venue: str
    match_date: datetime
    status: Literal["scheduled", "live", "completed"] = "scheduled"
    team1_score: MatchScore = Field(default_factory=MatchScore)
    team2_score: MatchScore = Field(default_factory=MatchScore)
    winner_id: Optional[str] = None
    winner_name: Optional[str] = None
    tournament_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class MatchCreate(BaseModel):
    team1_id: str
    team2_id: str
    venue: str
    match_date: datetime
    tournament_id: Optional[str] = None

class MatchUpdate(BaseModel):
    status: Optional[Literal["scheduled", "live", "completed"]] = None
    team1_score: Optional[MatchScore] = None
    team2_score: Optional[MatchScore] = None
    winner_id: Optional[str] = None

class Tournament(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    start_date: datetime
    end_date: datetime
    team_ids: List[str] = Field(default_factory=list)
    match_ids: List[str] = Field(default_factory=list)
    status: Literal["upcoming", "ongoing", "completed"] = "upcoming"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TournamentCreate(BaseModel):
    name: str
    start_date: datetime
    end_date: datetime
    team_ids: Optional[List[str]] = None

# ==================== ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "Cricket Management System API"}

# ==================== PLAYERS ====================

@api_router.post("/players", response_model=Player)
async def create_player(input: PlayerCreate):
    player = Player(**input.model_dump())
    
    # Get team name if team_id is provided
    if player.team_id:
        team = await db.teams.find_one({"id": player.team_id}, {"_id": 0})
        if team:
            player.team_name = team["name"]
    
    doc = player.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.players.insert_one(doc)
    return player

@api_router.get("/players", response_model=List[Player])
async def get_players():
    players = await db.players.find({}, {"_id": 0}).to_list(1000)
    for player in players:
        if isinstance(player['created_at'], str):
            player['created_at'] = datetime.fromisoformat(player['created_at'])
    return players

@api_router.get("/players/{player_id}", response_model=Player)
async def get_player(player_id: str):
    player = await db.players.find_one({"id": player_id}, {"_id": 0})
    if not player:
        raise HTTPException(status_code=404, detail="Player not found")
    if isinstance(player['created_at'], str):
        player['created_at'] = datetime.fromisoformat(player['created_at'])
    return player

@api_router.put("/players/{player_id}", response_model=Player)
async def update_player(player_id: str, input: PlayerUpdate):
    update_data = {k: v for k, v in input.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    
    # Get team name if team_id is being updated
    if "team_id" in update_data and update_data["team_id"]:
        team = await db.teams.find_one({"id": update_data["team_id"]}, {"_id": 0})
        if team:
            update_data["team_name"] = team["name"]
    
    result = await db.players.update_one({"id": player_id}, {"$set": update_data})
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Player not found")
    
    player = await db.players.find_one({"id": player_id}, {"_id": 0})
    if isinstance(player['created_at'], str):
        player['created_at'] = datetime.fromisoformat(player['created_at'])
    return player

@api_router.delete("/players/{player_id}")
async def delete_player(player_id: str):
    result = await db.players.delete_one({"id": player_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Player not found")
    return {"message": "Player deleted successfully"}

# ==================== TEAMS ====================

@api_router.post("/teams", response_model=Team)
async def create_team(input: TeamCreate):
    team = Team(**input.model_dump())
    
    # Get captain name if captain_id is provided
    if team.captain_id:
        captain = await db.players.find_one({"id": team.captain_id}, {"_id": 0})
        if captain:
            team.captain_name = captain["name"]
    
    doc = team.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.teams.insert_one(doc)
    return team

@api_router.get("/teams", response_model=List[Team])
async def get_teams():
    teams = await db.teams.find({}, {"_id": 0}).to_list(1000)
    for team in teams:
        if isinstance(team['created_at'], str):
            team['created_at'] = datetime.fromisoformat(team['created_at'])
    return teams

@api_router.get("/teams/{team_id}", response_model=Team)
async def get_team(team_id: str):
    team = await db.teams.find_one({"id": team_id}, {"_id": 0})
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    if isinstance(team['created_at'], str):
        team['created_at'] = datetime.fromisoformat(team['created_at'])
    return team

@api_router.put("/teams/{team_id}", response_model=Team)
async def update_team(team_id: str, input: TeamUpdate):
    update_data = {k: v for k, v in input.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    
    # Get captain name if captain_id is being updated
    if "captain_id" in update_data and update_data["captain_id"]:
        captain = await db.players.find_one({"id": update_data["captain_id"]}, {"_id": 0})
        if captain:
            update_data["captain_name"] = captain["name"]
    
    result = await db.teams.update_one({"id": team_id}, {"$set": update_data})
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Team not found")
    
    team = await db.teams.find_one({"id": team_id}, {"_id": 0})
    if isinstance(team['created_at'], str):
        team['created_at'] = datetime.fromisoformat(team['created_at'])
    return team

@api_router.delete("/teams/{team_id}")
async def delete_team(team_id: str):
    result = await db.teams.delete_one({"id": team_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Team not found")
    return {"message": "Team deleted successfully"}

@api_router.post("/teams/{team_id}/players/{player_id}")
async def add_player_to_team(team_id: str, player_id: str):
    team = await db.teams.find_one({"id": team_id}, {"_id": 0})
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    player = await db.players.find_one({"id": player_id}, {"_id": 0})
    if not player:
        raise HTTPException(status_code=404, detail="Player not found")
    
    # Add player to team
    if player_id not in team.get("player_ids", []):
        await db.teams.update_one(
            {"id": team_id},
            {"$push": {"player_ids": player_id}}
        )
    
    # Update player's team
    await db.players.update_one(
        {"id": player_id},
        {"$set": {"team_id": team_id, "team_name": team["name"]}}
    )
    
    return {"message": "Player added to team successfully"}

# ==================== MATCHES ====================

@api_router.post("/matches", response_model=Match)
async def create_match(input: MatchCreate):
    # Get team names
    team1 = await db.teams.find_one({"id": input.team1_id}, {"_id": 0})
    team2 = await db.teams.find_one({"id": input.team2_id}, {"_id": 0})
    
    if not team1 or not team2:
        raise HTTPException(status_code=404, detail="One or both teams not found")
    
    match_data = input.model_dump()
    match_data["team1_name"] = team1["name"]
    match_data["team2_name"] = team2["name"]
    
    match = Match(**match_data)
    
    doc = match.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['match_date'] = doc['match_date'].isoformat()
    
    await db.matches.insert_one(doc)
    
    # Add match to tournament if tournament_id is provided
    if match.tournament_id:
        await db.tournaments.update_one(
            {"id": match.tournament_id},
            {"$push": {"match_ids": match.id}}
        )
    
    return match

@api_router.get("/matches", response_model=List[Match])
async def get_matches():
    matches = await db.matches.find({}, {"_id": 0}).to_list(1000)
    for match in matches:
        if isinstance(match['created_at'], str):
            match['created_at'] = datetime.fromisoformat(match['created_at'])
        if isinstance(match['match_date'], str):
            match['match_date'] = datetime.fromisoformat(match['match_date'])
    return matches

@api_router.get("/matches/{match_id}", response_model=Match)
async def get_match(match_id: str):
    match = await db.matches.find_one({"id": match_id}, {"_id": 0})
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    if isinstance(match['created_at'], str):
        match['created_at'] = datetime.fromisoformat(match['created_at'])
    if isinstance(match['match_date'], str):
        match['match_date'] = datetime.fromisoformat(match['match_date'])
    return match

@api_router.put("/matches/{match_id}", response_model=Match)
async def update_match(match_id: str, input: MatchUpdate):
    update_data = {k: v for k, v in input.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    
    # Get winner name if winner_id is being updated
    if "winner_id" in update_data and update_data["winner_id"]:
        winner_team = await db.teams.find_one({"id": update_data["winner_id"]}, {"_id": 0})
        if winner_team:
            update_data["winner_name"] = winner_team["name"]
    
    result = await db.matches.update_one({"id": match_id}, {"$set": update_data})
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Match not found")
    
    match = await db.matches.find_one({"id": match_id}, {"_id": 0})
    if isinstance(match['created_at'], str):
        match['created_at'] = datetime.fromisoformat(match['created_at'])
    if isinstance(match['match_date'], str):
        match['match_date'] = datetime.fromisoformat(match['match_date'])
    return match

@api_router.delete("/matches/{match_id}")
async def delete_match(match_id: str):
    result = await db.matches.delete_one({"id": match_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Match not found")
    return {"message": "Match deleted successfully"}

# ==================== TOURNAMENTS ====================

@api_router.post("/tournaments", response_model=Tournament)
async def create_tournament(input: TournamentCreate):
    tournament_data = input.model_dump()
    if tournament_data.get('team_ids') is None:
        tournament_data['team_ids'] = []
    tournament = Tournament(**tournament_data)
    
    doc = tournament.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['start_date'] = doc['start_date'].isoformat()
    doc['end_date'] = doc['end_date'].isoformat()
    
    await db.tournaments.insert_one(doc)
    return tournament

@api_router.get("/tournaments", response_model=List[Tournament])
async def get_tournaments():
    tournaments = await db.tournaments.find({}, {"_id": 0}).to_list(1000)
    for tournament in tournaments:
        if isinstance(tournament['created_at'], str):
            tournament['created_at'] = datetime.fromisoformat(tournament['created_at'])
        if isinstance(tournament['start_date'], str):
            tournament['start_date'] = datetime.fromisoformat(tournament['start_date'])
        if isinstance(tournament['end_date'], str):
            tournament['end_date'] = datetime.fromisoformat(tournament['end_date'])
    return tournaments

@api_router.get("/tournaments/{tournament_id}", response_model=Tournament)
async def get_tournament(tournament_id: str):
    tournament = await db.tournaments.find_one({"id": tournament_id}, {"_id": 0})
    if not tournament:
        raise HTTPException(status_code=404, detail="Tournament not found")
    if isinstance(tournament['created_at'], str):
        tournament['created_at'] = datetime.fromisoformat(tournament['created_at'])
    if isinstance(tournament['start_date'], str):
        tournament['start_date'] = datetime.fromisoformat(tournament['start_date'])
    if isinstance(tournament['end_date'], str):
        tournament['end_date'] = datetime.fromisoformat(tournament['end_date'])
    return tournament

# ==================== STATISTICS ====================

@api_router.get("/stats/dashboard")
async def get_dashboard_stats():
    total_players = await db.players.count_documents({})
    total_teams = await db.teams.count_documents({})
    total_matches = await db.matches.count_documents({})
    live_matches = await db.matches.count_documents({"status": "live"})
    
    # Get top performers - optimized query with projection
    players = await db.players.find({}, {"_id": 0, "name": 1, "stats": 1}).to_list(1000)
    top_batsmen = sorted(players, key=lambda x: x.get("stats", {}).get("runs", 0), reverse=True)[:5]
    top_bowlers = sorted(players, key=lambda x: x.get("stats", {}).get("wickets", 0), reverse=True)[:5]
    
    # Get recent matches
    recent_matches = await db.matches.find(
        {"status": "completed"},
        {"_id": 0}
    ).sort("match_date", -1).limit(5).to_list(5)
    
    for match in recent_matches:
        if isinstance(match.get('created_at'), str):
            match['created_at'] = datetime.fromisoformat(match['created_at'])
        if isinstance(match.get('match_date'), str):
            match['match_date'] = datetime.fromisoformat(match['match_date'])
    
    return {
        "total_players": total_players,
        "total_teams": total_teams,
        "total_matches": total_matches,
        "live_matches": live_matches,
        "top_batsmen": top_batsmen,
        "top_bowlers": top_bowlers,
        "recent_matches": recent_matches
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
```

---

### File 2: `/app/backend/requirements.txt`

```
fastapi==0.110.1
uvicorn==0.25.0
motor==3.3.1
pymongo==4.5.0
pydantic>=2.6.4
python-dotenv>=1.0.1
email-validator>=2.1.0
python-jose[cryptography]>=3.3.0
passlib[bcrypt]>=1.7.4
python-multipart>=0.0.9
bcrypt==4.1.3
jq>=1.6.0
typer>=0.9.0
emergentintegrations==0.1.0
```

---

### File 3: `/app/backend/.env`

```
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
```

---

## FRONTEND SOURCE CODE

Due to character limits, I'll create a continuation document. Let me save this and create the frontend source code document...