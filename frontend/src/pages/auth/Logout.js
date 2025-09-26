// src/Logout.js

import React from 'react';
import { connect } from 'react-redux';
import Button from '@mui/material/Button';

function Logout(props) {
    const handleLogout = () => {
        // Remove the token from localStorage
        localStorage.removeItem('token');
        
        // Dispatch action to update the Redux store
        props.removeUser();
        
        // Optionally redirect or perform other actions
        // window.location.href = '/login'; // Example redirection
    };

    return (
        <Button variant="contained" color="secondary" onClick={handleLogout}>
            Đăng Xuất
        </Button>
    );
}

const mapDispatchToProps = dispatch => ({
    removeUser: () => dispatch({ type: 'USER', value: null })
});

export default connect(null, mapDispatchToProps)(Logout);
