import requests
import sys
from datetime import datetime, timezone
import json

class CricketAPITester:
    def __init__(self, base_url="https://sport-hub-27.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.created_ids = {
            'players': [],
            'teams': [],
            'matches': [],
            'tournaments': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json() if response.content else {}
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   Error details: {error_detail}")
                except:
                    print(f"   Response text: {response.text}")

            return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_dashboard_stats(self):
        """Test dashboard statistics endpoint"""
        return self.run_test("Dashboard Stats", "GET", "stats/dashboard", 200)

    def test_create_player(self, name, role, age=None, team_id=None):
        """Create a player"""
        data = {
            "name": name,
            "role": role
        }
        if age:
            data["age"] = age
        if team_id:
            data["team_id"] = team_id
            
        success, response = self.run_test(
            f"Create Player ({name})",
            "POST",
            "players",
            200,
            data=data
        )
        if success and 'id' in response:
            self.created_ids['players'].append(response['id'])
            return response['id']
        return None

    def test_get_players(self):
        """Get all players"""
        return self.run_test("Get All Players", "GET", "players", 200)

    def test_get_player(self, player_id):
        """Get a specific player"""
        return self.run_test(f"Get Player {player_id}", "GET", f"players/{player_id}", 200)

    def test_update_player(self, player_id, updates):
        """Update a player"""
        return self.run_test(f"Update Player {player_id}", "PUT", f"players/{player_id}", 200, data=updates)

    def test_delete_player(self, player_id):
        """Delete a player"""
        success, _ = self.run_test(f"Delete Player {player_id}", "DELETE", f"players/{player_id}", 200)
        if success and player_id in self.created_ids['players']:
            self.created_ids['players'].remove(player_id)
        return success

    def test_create_team(self, name, captain_id=None):
        """Create a team"""
        data = {"name": name}
        if captain_id:
            data["captain_id"] = captain_id
            
        success, response = self.run_test(
            f"Create Team ({name})",
            "POST",
            "teams",
            200,
            data=data
        )
        if success and 'id' in response:
            self.created_ids['teams'].append(response['id'])
            return response['id']
        return None

    def test_get_teams(self):
        """Get all teams"""
        return self.run_test("Get All Teams", "GET", "teams", 200)

    def test_add_player_to_team(self, team_id, player_id):
        """Add player to team"""
        return self.run_test(
            f"Add Player to Team",
            "POST",
            f"teams/{team_id}/players/{player_id}",
            200
        )

    def test_create_match(self, team1_id, team2_id, venue, match_date):
        """Create a match"""
        data = {
            "team1_id": team1_id,
            "team2_id": team2_id,
            "venue": venue,
            "match_date": match_date
        }
        
        success, response = self.run_test(
            f"Create Match ({venue})",
            "POST",
            "matches",
            200,
            data=data
        )
        if success and 'id' in response:
            self.created_ids['matches'].append(response['id'])
            return response['id']
        return None

    def test_get_matches(self):
        """Get all matches"""
        return self.run_test("Get All Matches", "GET", "matches", 200)

    def test_update_match_score(self, match_id, score_data):
        """Update match score"""
        return self.run_test(
            f"Update Match Score",
            "PUT",
            f"matches/{match_id}",
            200,
            data=score_data
        )

    def test_create_tournament(self, name, start_date, end_date):
        """Create a tournament"""
        data = {
            "name": name,
            "start_date": start_date,
            "end_date": end_date
        }
        
        success, response = self.run_test(
            f"Create Tournament ({name})",
            "POST",
            "tournaments",
            200,
            data=data
        )
        if success and 'id' in response:
            self.created_ids['tournaments'].append(response['id'])
            return response['id']
        return None

    def test_get_tournaments(self):
        """Get all tournaments"""
        return self.run_test("Get All Tournaments", "GET", "tournaments", 200)

    def cleanup_created_data(self):
        """Clean up created test data"""
        print("\n🧹 Cleaning up test data...")
        
        # Delete matches first (they reference teams)
        for match_id in self.created_ids['matches']:
            self.run_test(f"Cleanup Match", "DELETE", f"matches/{match_id}", 200)
        
        # Delete players (they reference teams)
        for player_id in self.created_ids['players']:
            self.run_test(f"Cleanup Player", "DELETE", f"players/{player_id}", 200)
            
        # Delete teams
        for team_id in self.created_ids['teams']:
            self.run_test(f"Cleanup Team", "DELETE", f"teams/{team_id}", 200)

def main():
    print("🏏 Starting Cricket Management System API Tests")
    print("=" * 60)
    
    tester = CricketAPITester()
    
    try:
        # Test basic endpoints
        print("\n📊 Testing Basic Endpoints")
        tester.test_root_endpoint()
        tester.test_dashboard_stats()
        
        # Test Players CRUD
        print("\n👥 Testing Players Management")
        tester.test_get_players()
        
        player1_id = tester.test_create_player("Test Batsman", "batsman", 25)
        player2_id = tester.test_create_player("Test Bowler", "bowler", 28)
        player3_id = tester.test_create_player("Test Keeper", "wicket-keeper", 24)
        
        if player1_id:
            tester.test_get_player(player1_id)
            tester.test_update_player(player1_id, {"age": 26})
        
        # Test Teams CRUD
        print("\n🛡️ Testing Teams Management")
        tester.test_get_teams()
        
        team1_id = tester.test_create_team("Test Team A", player1_id)
        team2_id = tester.test_create_team("Test Team B", player2_id)
        
        # Test adding players to teams
        if team1_id and player3_id:
            tester.test_add_player_to_team(team1_id, player3_id)
        
        # Test Matches CRUD
        print("\n📅 Testing Matches Management")
        tester.test_get_matches()
        
        if team1_id and team2_id:
            match_date = datetime.now(timezone.utc).isoformat()
            match_id = tester.test_create_match(
                team1_id, team2_id, 
                "Test Stadium", 
                match_date
            )
            
            # Test score update
            if match_id:
                score_data = {
                    "status": "completed",
                    "team1_score": {"runs": 180, "wickets": 8, "overs": 20.0},
                    "team2_score": {"runs": 175, "wickets": 10, "overs": 19.5},
                    "winner_id": team1_id
                }
                tester.test_update_match_score(match_id, score_data)
        
        # Test Tournaments CRUD
        print("\n🏆 Testing Tournaments Management")
        tester.test_get_tournaments()
        
        start_date = datetime.now(timezone.utc).isoformat()
        end_date = datetime(2024, 12, 31, tzinfo=timezone.utc).isoformat()
        tournament_id = tester.test_create_tournament("Test Tournament", start_date, end_date)
        
        # Test dashboard stats again to see updated data
        print("\n📊 Testing Dashboard Stats with Data")
        tester.test_dashboard_stats()
        
    finally:
        # Cleanup
        tester.cleanup_created_data()
    
    # Print results
    print(f"\n📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    print("=" * 60)
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"❌ {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())