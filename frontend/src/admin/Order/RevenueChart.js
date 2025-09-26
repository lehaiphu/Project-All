import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const RevenueChart = () => {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchTotalRevenue = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/revenue/total');
        setTotalRevenue(response.data.total);
        
        // Sample daily revenue data for 30 days
        const dailyRevenueData = Array.from({ length: 30 }, (_, index) => ({
          name: `Ngày ${index + 1}`, // Day name
          doanhthu: Math.floor(Math.random() * 10000) + 1000 // Random revenue data
        }));

        setData(dailyRevenueData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchTotalRevenue();
  }, []);

  return (
    <div style={styles.chartContainer}>
      <h2 style={styles.chartTitle}>Tổng doanh thu</h2>
      <div style={styles.chartWrapper}>
        <BarChart width={window.innerWidth - 100} height={400} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="doanhthu" fill="#8884d8" />
        </BarChart>
      </div>
    </div>
  );
};

// Styles object
const styles = {
  chartContainer: {
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  },
  chartTitle: {
    textAlign: 'center',
    fontSize: '24px',
    color: '#333',
  },
  totalRevenue: {
    textAlign: 'center',
    fontSize: '18px',
    margin: '10px 0',
    color: '#555',
  },
  chartWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '20px',
    overflowX: 'auto', // Allow horizontal scroll if necessary
  },
};

export default RevenueChart;
