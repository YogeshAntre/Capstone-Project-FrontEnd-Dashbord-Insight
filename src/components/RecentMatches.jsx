import React from 'react';

const RecentMatches = ({ matches }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="recent-matches">
      <h3>Recent Matches</h3>
      <div className="matches-table">
        <div className="table-header">
          <span>Date</span>
          <span>Teams</span>
          <span>Venue</span>
          <span>Result</span>
        </div>
        {matches.map((match, index) => (
          <div key={index} className="table-row">
            <span>{formatDate(match.match_date)}</span>
            <span>{match.team1} v {match.team2}</span>
            <span>{match.ground}</span>
            <span>{match.winner} by {match.margin}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentMatches;