import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Function to fetch all paginated records
export const fetchAllPaginatedRecords = async (endpoint, pageSize = 10) => {
  let allRecords = [];
  let currentPage = 1;
  let hasNextPage = true;

  try {
    while (hasNextPage) {
      const response = await api.get(`${endpoint}?page=${currentPage}&page_size=${pageSize}`);
      const data = response.data;
      
      // Handle different pagination response formats
      if (data.results) {
        // Standard DRF pagination
        allRecords = [...allRecords, ...data.results];
        hasNextPage = !!data.next; // Check if there's a next page
      } else if (Array.isArray(data)) {
        // Direct array response (no pagination)
        allRecords = data;
        hasNextPage = false;
      } else {
        // Other formats
        allRecords = Object.values(data);
        hasNextPage = false;
      }
      
      currentPage++;
      
      // Safety break to prevent infinite loops
      if (currentPage > 100) {
        console.warn('Breaking pagination loop after 100 pages');
        break;
      }
    }
    
    return allRecords;
  } catch (error) {
    console.error(`Error fetching paginated records from ${endpoint}:`, error);
    return [];
  }
};

// Updated API functions to use pagination
export const getMatches = () => fetchAllPaginatedRecords('/matches/');
export const getPlayers = () => fetchAllPaginatedRecords('/players/');
export const getBattingRecords = () => fetchAllPaginatedRecords('/batting/');
export const getBowlingRecords = () => fetchAllPaginatedRecords('/bowling/');

// For endpoints that don't need pagination (custom endpoints)
export const getTopScorers = (limit = 10) => api.get(`/batting/top_scorers/?limit=${limit}`).then(response => {
  return response.data.results || response.data;
});

export const getTopWicketTakers = (limit = 10) => api.get(`/bowling/top_wicket_takers/?limit=${limit}`).then(response => {
  return response.data.results || response.data;
});

// Single item endpoints (don't need pagination)
export const getMatch = (id) => api.get(`/matches/${id}/`).then(response => response.data);
export const getPlayer = (id) => api.get(`/players/${id}/`).then(response => response.data);
export const getPlayerStats = (id) => api.get(`/players/${id}/stats/`).then(response => response.data);
export const getTeamMatches = (team) => api.get(`/matches/team_matches/?team=${team}`).then(response => response.data);
export const getGroundMatches = (ground) => api.get(`/matches/ground_matches/?ground=${ground}`).then(response => response.data);
export const getBattingByMatch = (matchId) => api.get(`/batting/by_match/?match_id=${matchId}`).then(response => response.data);
export const getBowlingByMatch = (matchId) => api.get(`/bowling/by_match/?match_id=${matchId}`).then(response => response.data);
export const getPlayerPerformance = (playerId) => api.get(`/player-performance/${playerId}/`).then(response => response.data);
export const comparePlayers = (playerIds) => api.get(`/compare-players/?ids=${playerIds}`).then(response => response.data);

export default api;