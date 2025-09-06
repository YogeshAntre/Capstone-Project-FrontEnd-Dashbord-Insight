// import React from 'react';

// const TopPerformers = ({ title, data, valueKey, isBatting }) => {
//   // Calculate maximum value for percentage bars
//   const maxValue = Math.max(...data.map(item => item[valueKey] || 0));
  
//   return (
//     <div className="top-performers">
//       <h3>{title}</h3>
//       <div className="performers-list">
//         {data.map((player, index) => {
//           const percentage = maxValue > 0 ? (player[valueKey] / maxValue) * 100 : 0;
          
//           return (
//             <div key={index} className="performer-item">
//               <div className="performer-info">
//                 <span className="player-name">{player.player__name}</span>
//                 <span className="player-value">{player[valueKey]}</span>
//               </div>
//               <div className="performance-bar">
//                 <div 
//                   className="bar-fill" 
//                   style={{ width: `${percentage}%` }}
//                 ></div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// import React from 'react';
// import Highcharts from 'highcharts';
// import HighchartsReact from 'highcharts-react-official';

// const TopPerformers = ({ title, data, valueKey, isBatting }) => {
//   // Prepare data for Highcharts
//   const chartData = data.map(player => ({
//     name: player.player__name,
//     y: player[valueKey] || 0,
//     color: isBatting ? '#3498db' : '#e74c3c'
//   })).reverse(); // Reverse to show top performer at top

//   // Highcharts options
//   const options = {
//     chart: {
//       type: 'bar',
//       height: 400,
//       backgroundColor: 'transparent',
//       spacing: [20, 10, 15, 10]
//     },
//     title: {
//       text: title,
//       style: {
//         fontSize: '18px',
//         fontWeight: 'bold',
//         color: '#2c3e50'
//       }
//     },
//     xAxis: {
//       type: 'category',
//       lineWidth: 0,
//       tickLength: 0,
//       labels: {
//         style: {
//           fontSize: '14px',
//           fontWeight: 'bold',
//           color: '#2c3e50'
//         }
//       }
//     },
//     yAxis: {
//       min: 0,
//       title: {
//         text: isBatting ? 'Runs' : 'Wickets',
//         style: {
//           fontSize: '14px',
//           color: '#7f8c8d'
//         }
//       },
//       gridLineWidth: 1,
//       gridLineColor: '#ecf0f1',
//       tickInterval: isBatting ? 200 : 5,
//       labels: {
//         style: {
//           fontSize: '12px',
//           color: '#7f8c8d'
//         }
//       }
//     },
//     legend: {
//       enabled: false
//     },
//     tooltip: {
//       pointFormat: '{point.y} ' + (isBatting ? 'runs' : 'wickets'),
//       backgroundColor: 'rgba(255, 255, 255, 0.95)',
//       borderWidth: 0,
//       borderRadius: 8,
//       shadow: true,
//       style: {
//         fontSize: '14px'
//       }
//     },
//     plotOptions: {
//       bar: {
//         borderRadius: 4,
//         dataLabels: {
//           enabled: true,
//           inside: true,
//           align: 'right',
//           style: {
//             fontSize: '14px',
//             fontWeight: 'bold',
//             color: 'white',
//             textOutline: 'none'
//           },
//           format: '{point.y}'
//         },
//         groupPadding: 0.3,
//         pointPadding: 0.1
//       }
//     },
//     credits: {
//       enabled: false
//     },
//     series: [{
//       name: isBatting ? 'Runs' : 'Wickets',
//       data: chartData
//     }]
//   };

//   return (
//     <div className="top-performers">
//       <HighchartsReact
//         highcharts={Highcharts}
//         options={options}
//       />
//     </div>
//   );
// };

// export default TopPerformers;
import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const TopPerformers = ({ title, data, valueKey, isBatting }) => {
  // Prepare data for Highcharts Pie Chart
  const chartData = data.map((player, index) => ({
    name: player.player__name,
    y: player[valueKey] || 0,
    color: getColorByIndex(index, isBatting)
  }));

  // Function to generate colors based on index
  function getColorByIndex(index, isBatting) {
    const battingColors = [
      '#3498db', '#2980b9', '#1abc9c', '#16a085', '#27ae60', 
      '#2ecc71', '#f1c40f', '#f39c12', '#e67e22', '#d35400'
    ];
    
    const bowlingColors = [
      '#e74c3c', '#c0392b', '#9b59b6', '#8e44ad', '#34495e',
      '#2c3e50', '#e67e22', '#d35400', '#f39c12', '#f1c40f'
    ];
    
    const colors = isBatting ? battingColors : bowlingColors;
    return colors[index % colors.length];
  }

  // Calculate total for percentage display
  const totalValue = data.reduce((sum, player) => sum + (player[valueKey] || 0), 0);

  // Highcharts options for Pie Chart
  const options = {
    chart: {
      type: 'pie',
      height: 400,
      backgroundColor: 'transparent',
      spacing: [20, 10, 15, 10],
      style: {
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
      },
      animation: {
        duration: 1500,
        easing: 'easeOutBounce'
      }
    },
    title: {
      text: title,
      style: {
        fontSize: '20px',
        fontWeight: '800',
        color: '#2c3e50',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
      },
      margin: 25
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b><br/>{point.y} ' + (isBatting ? 'runs' : 'wickets'),
          style: {
            fontSize: '12px',
            fontWeight: '600',
            color: '#2c3e50',
            textOutline: 'none'
          },
          distance: 20,
          connectorWidth: 2,
          connectorColor: '#7f8c8d'
        },
        showInLegend: true,
        startAngle: 0,
        endAngle: 360,
        center: ['50%', '50%'],
        size: '80%',
        innerSize: '40%', // For donut chart effect
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    },
    tooltip: {
      pointFormat: '<span style="color:{point.color}">●</span> {point.name}: <b>{point.y} ' + 
                  (isBatting ? 'runs' : 'wickets') + 
                  '</b> ({point.percentage:.1f}%)',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderWidth: 0,
      borderRadius: 8,
      shadow: true,
      style: {
        fontSize: '14px',
        fontWeight: '600'
      }
    },
    legend: {
      layout: 'vertical',
      align: 'right',
      verticalAlign: 'middle',
      itemStyle: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#2c3e50'
      },
      itemHoverStyle: {
        color: '#3498db'
      },
      itemMarginBottom: 10
    },
    series: [{
      name: isBatting ? 'Runs' : 'Wickets',
      data: chartData,
      size: '80%',
      dataLabels: {
        formatter: function() {
          return Math.round(this.percentage) + '%';
        },
        distance: -30,
        style: {
          fontSize: '12px',
          fontWeight: 'bold',
          color: '#ffffff',
          textOutline: '1px contrast'
        }
      }
    }],
    credits: {
      enabled: false
    },
    responsive: {
      rules: [{
        condition: {
          maxWidth: 768
        },
        chartOptions: {
          legend: {
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom'
          },
          plotOptions: {
            pie: {
              dataLabels: {
                enabled: false
              }
            }
          }
        }
      }]
    }
  };

  return (
    <div className="top-performers">
      <HighchartsReact
        highcharts={Highcharts}
        options={options}
      />
      
      {/* Additional summary information */}
      <div className="pie-chart-summary">
        <div className="summary-item">
          <span className="summary-label">Total {isBatting ? 'Runs' : 'Wickets'}:</span>
          <span className="summary-value">{totalValue}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Top Performer:</span>
          <span className="summary-value">
            {data[0]?.player__name} ({data[0]?.[valueKey] || 0})
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopPerformers;