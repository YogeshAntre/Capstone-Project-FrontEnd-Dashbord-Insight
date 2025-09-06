// import React, { useState, useEffect } from 'react';
// import Header from './Header';
// import StatsCard from './StatsCard';
// import TopPerformers from './TopPerformers';
// import RecentMatches from './RecentMatches';
// import WinLossChart from './WinLossChart';
// import LoadingSpinner from './LoadingSpinner';
// import { 
//   getMatches, 
//   getPlayers, 
//   getTopScorers, 
//   getTopWicketTakers 
// } from '../services/api';
// import '../styles/Dashboard.css';

// const Dashboard = () => {
//   const [stats, setStats] = useState({
//     totalMatches: 0,
//     totalPlayers: 0,
//     totalTeams: 0,
//     winPercentage: 0
//   });
//   const [topScorers, setTopScorers] = useState([]);
//   const [topBowlers, setTopBowlers] = useState([]);
//   const [recentMatches, setRecentMatches] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Helper function to extract data from API response
//   const extractData = (response) => {
//     if (!response || !response.data) return [];
    
//     // Handle different response formats
//     if (Array.isArray(response.data)) {
//         console.log('data',response.data)
//       return response.data; // Direct array response
//     } else if (response.data.results && Array.isArray(response.data.results)) {
//       return response.data.results; // Paginated response
//     } else if (Array.isArray(response.data.data)) {
//       return response.data.data; // Some APIs use data property
//     }
    
//     return []; // Fallback to empty array
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         console.log('Fetching dashboard data...',getMatches());
        
//         // Fetch all data in parallel
//         const [matchesRes, playersRes, scorersRes, bowlersRes] = await Promise.all([
//           getMatches(),
//           getPlayers(),
//           getTopScorers(7),
//           getTopWicketTakers(7)
//         ]);

//         // Extract data from API responses using helper function
//         const matches = extractData(matchesRes);
//         const players = extractData(playersRes);
//         const scorers = extractData(scorersRes);
//         const bowlers = extractData(bowlersRes);

//         console.log('YOGESH API Responses:', {
//           matches, players, scorers, bowlers
//         });

//         // Calculate stats - Extract unique teams
//         const teams = new Set();
//         if (matches && Array.isArray(matches)) {
//           matches.forEach(match => {
//             if (match.team1) teams.add(match.team1);
//             if (match.team2) teams.add(match.team2);
//           });
//         }

//         // Calculate win percentage (mock data for now)
//         const winPercentage = 55;

//         setStats({
//           totalMatches: Array.isArray(matches) ? matches.length : 0,
//           totalPlayers: Array.isArray(players) ? players.length : 0,
//           totalTeams: teams.size,
//           winPercentage
//         });

//         setTopScorers(Array.isArray(scorers) ? scorers : []);
//         setTopBowlers(Array.isArray(bowlers) ? bowlers : []);
        
//         // Get recent matches (last 5)
//         if (Array.isArray(matches) && matches.length > 0) {
//           const sortedMatches = [...matches].sort((a, b) => 
//             new Date(b.match_date || b.date || 0) - new Date(a.match_date || a.date || 0)
//           );
//           setRecentMatches(sortedMatches.slice(0, 5));
//         } else {
//           setRecentMatches([]);
//         }

//       } catch (error) {
//         console.error('Error fetching dashboard data:', error);
//         // Set empty data on error
//         setTopScorers([]);
//         setTopBowlers([]);
//         setRecentMatches([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return <LoadingSpinner />;
//   }

//   return (
//     <div className="dashboard">
//       <Header />
      
//       <div className="stats-grid">
//         <StatsCard title="Total Matches" value={stats.totalMatches} />
//         <StatsCard title="Total Players" value={stats.totalPlayers} />
//         <StatsCard title="Total Teams" value={stats.totalTeams} />
//         <StatsCard title="Win %" value={`${stats.winPercentage}%`} />
//       </div>

//       <div className="content-grid">
//         <div className="left-column">
//           <TopPerformers 
//             title="Top Scorers" 
//             data={topScorers} 
//             valueKey="total_runs" 
//             isBatting={true}
//           />
//           <TopPerformers 
//             title="Best Bowlers" 
//             data={topBowlers} 
//             valueKey="total_wickets" 
//             isBatting={false}
//           />
//         </div>
        
//         <div className="right-column">
//           <RecentMatches matches={recentMatches} />
//           <WinLossChart />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from 'react';
import Header from './Header';
import StatsCard from './StatsCard';
import TopPerformers from './TopPerformers';
import RecentMatches from './RecentMatches';
import WinLossChart from './WinLossChart';
import LoadingSpinner from './LoadingSpinner';
import { 
  getMatches, 
  getPlayers, 
  getTopScorers, 
  getTopWicketTakers 
} from '../services/api';
import '../styles/Dashboard.css';



const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMatches: 0,
    totalPlayers: 0,
    totalTeams: 0,
    winPercentage: 0
  });
  const [topScorers, setTopScorers] = useState([]);
  const [topBowlers, setTopBowlers] = useState([]);
  const [recentMatches, setRecentMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paginationInfo, setPaginationInfo] = useState({
    matchesCount: 0,
    playersCount: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching dashboard data...');
        
        // Fetch all data in parallel
        const [matches, players, scorersRes, bowlersRes] = await Promise.all([
          getMatches(),
          getPlayers(),
          getTopScorers(10),
          getTopWicketTakers(10)
        ]);

        console.log('Fetched data:', {
          matchesCount: matches.length,
          playersCount: players.length,
          scorersCount: Array.isArray(scorersRes) ? scorersRes.length : 0,
          bowlersCount: Array.isArray(bowlersRes) ? bowlersRes.length : 0
        });

        // Extract data from API responses
        const scorers = Array.isArray(scorersRes) ? scorersRes : [];
        const bowlers = Array.isArray(bowlersRes) ? bowlersRes : [];

        // Calculate stats - Extract unique teams
        const teams = new Set();
        if (matches && Array.isArray(matches)) {
          matches.forEach(match => {
            if (match.team1) teams.add(match.team1);
            if (match.team2) teams.add(match.team2);
          });
        }

        // Calculate win percentage (mock data for now)
        const winPercentage = 55;

        setStats({
          totalMatches: Array.isArray(matches) ? matches.length : 0,
          totalPlayers: Array.isArray(players) ? players.length : 0,
          totalTeams: teams.size,
          winPercentage
        });

        setPaginationInfo({
          matchesCount: matches.length,
          playersCount: players.length
        });

        setTopScorers(scorers);
        setTopBowlers(bowlers);
        
        // Get recent matches (last 5)
        if (Array.isArray(matches) && matches.length > 0) {
          const sortedMatches = [...matches].sort((a, b) => 
            new Date(b.match_date || b.date || 0) - new Date(a.match_date || a.date || 0)
          );
          setRecentMatches(sortedMatches.slice(0, 5));
        } else {
          setRecentMatches([]);
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Set empty data on error
        setTopScorers([]);
        setTopBowlers([]);
        setRecentMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
    {/* <div className='container'>
    <Register/>
    </div>

    <div className='container'>
    <Login/>
    </div>

    <div className='container'>
    <Profile/>
    </div> */}


    
    <div className="dashboard">
      <Header />
    
      <div className="stats-grid">
        <StatsCard title="Total Matches" value={stats.totalMatches} />
        <StatsCard title="Total Players" value={stats.totalPlayers} />
        <StatsCard title="Total Teams" value={stats.totalTeams} />
        <StatsCard title="Win %" value={`${stats.winPercentage}%`} />
      </div>

      <div className="pagination-info">
        <small>Loaded {paginationInfo.matchesCount} matches and {paginationInfo.playersCount} players</small>
      </div>

      <div className="content-grid">
        <div className="left-column">
          <TopPerformers 
            title="Top Scorers" 
            data={topScorers} 
            valueKey="total_runs" 
            isBatting={true}
          />
          <TopPerformers 
            title="Best Bowlers" 
            data={topBowlers} 
            valueKey="total_wickets" 
            isBatting={false}
          />
        </div>
        
        <div className="right-column">
          <RecentMatches matches={recentMatches} />
          {/* <WinLossChart /> */}
        </div>


        
        <div>
            
            
        </div>
      </div>
    </div>
    </>
  );
};

export default Dashboard;