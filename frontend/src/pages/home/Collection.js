import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const Collections = () => {
  const [showNotification, setShowNotification] = useState(false);
  const user = useSelector((state) => state.user_data); // Get user info from Redux store

  // Show notification if user is not logged in
  const handleClick = () => {
    if (!user) {
      setShowNotification(true);
    } else {
      window.location.href = '/random';
    }
  };

  // Automatically hide notification after 5 seconds
  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 5000);

      // Cleanup timer if component unmounts or notification hides
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  // Close notification manually
  const handleCloseNotification = () => {
    setShowNotification(false);
  };

  return (
    <div style={{ padding: '50px 0', backgroundColor: '#fff', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '30px', color: '#333' }}>
        Hãy xem siêu xe nào sẽ cùng đồng hành với bạn
      </h2>
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', gap: '20px', flexWrap: 'wrap' }}>
        {/* Audi Collection */}
        <div style={{
          flex: '1 1 calc(25% - 20px)',
          maxWidth: '300px',
          position: 'relative',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}>
          <img src={require("../../assets/img/audii.gif")} alt="Audi" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            padding: '20px',
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)',
            color: '#fff',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', margin: '0' }}>Audi</h3>
          </div>
        </div>

        {/* Lamborghini Collection */}
        <div style={{
          flex: '1 1 calc(25% - 20px)',
          maxWidth: '300px',
          position: 'relative',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}>
          <img src={require("../../assets/img/lamboo.gif")} alt="Lamborghini" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            padding: '20px',
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)',
            color: '#fff',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', margin: '0' }}>Lamborghini</h3>
          </div>
        </div>

        {/* BMW Collection */}
        <div style={{
          flex: '1 1 calc(25% - 20px)',
          maxWidth: '300px',
          position: 'relative',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}>
          <img src={require("../../assets/img/bmm.gif")} alt="BMW" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            padding: '20px',
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)',
            color: '#fff',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', margin: '0' }}>BMW</h3>
          </div>
        </div>

        {/* Ferrari Collection */}
        <div style={{
          flex: '1 1 calc(25% - 20px)',
          maxWidth: '300px',
          position: 'relative',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          marginBottom: '20px'
        }}>
          <img src={require("../../assets/img/fee.gif")} alt="Ferrari" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            padding: '20px',
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)',
            color: '#fff',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '1.5rem', margin: '0' }}>Ferrari</h3>
          </div>
        </div>
      </div>

      {/* Circular Button */}
    </div>
  );
};

export default Collections;
