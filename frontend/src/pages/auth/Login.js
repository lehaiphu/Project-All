import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { Modal, Button, TextField, CircularProgress, Typography, Snackbar, Alert } from '@mui/material';
import axios from 'axios';
import Logout from './Logout'; // Import the Logout component

function Auth(props) {
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [error, setError] = useState('');
    const [errorKeys, setErrorKeys] = useState([]);
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

    useEffect(() => {
        setLoggedIn(!!localStorage.getItem('token'));
    }, []);

    const handleClose = () => {
        setShow(false);
        props.hideAuth();
    };

    const handleShow = () => {
        setShow(true);
    };

    const handleSwitch = () => {
        setIsRegister(!isRegister);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        const endpoint = isRegister ? 'http://127.0.0.1:8000/api/register' : 'http://127.0.0.1:8000/api/login';
        const payload = isRegister 
            ? { name, email, password, password_confirmation: passwordConfirm }
            : { email, password };

        try {
            const result = await axios.post(endpoint, payload);
            localStorage.setItem('token', result.data.token);
            props.addUser(result.data.user);
            setLoggedIn(true);
            handleClose();
        } catch (error) {
            if (isRegister) {
                if (error.response && error.response.data) {
                    try {
                        const parsedError = JSON.parse(error.response.data);
                        setErrorKeys(Object.keys(parsedError));
                        setError(parsedError);
                    } catch (parseError) {
                        setErrorKeys(['general']);
                        setError({ general: 'An unexpected error occurred. Please try again later.' });
                    }
                } else {
                    setErrorKeys(['general']);
                    setError({ general: 'An error occurred. Please try again later' });
                }
            } else {
                setError('Invalid credentials!');
            }
            setLoading(false);
        }
    };

    return (
        <React.Fragment>
            {!loggedIn ? (
                <>
                    <Button 
                        variant="contained" 
                        color="primary" 
                        onClick={handleShow}
                        style={{ backgroundColor: '#ff9999', color: '#fff' }} // Màu đỏ nhẹ cho nút Đăng Nhập
                    >
                        {isRegister ? 'Đăng Kí' : 'Đăng Nhập'}
                    </Button>
                    <Modal open={show} onClose={handleClose}>
                        <div style={{
                            width: '400px',
                            margin: '100px auto',
                            padding: '20px',
                            backgroundColor: '#fff',
                            borderRadius: '8px',
                            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                        }}>
                            <Typography variant="h6" gutterBottom>
                                {isRegister ? 'Người dùng đăng kí' : 'Người dùng đăng nhập'}
                            </Typography>
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {error &&
                                    <Snackbar open={true} autoHideDuration={6000} onClose={() => setError('')}>
                                        <Alert onClose={() => setError('')} severity="error">
                                            {error}
                                        </Alert>
                                    </Snackbar>
                                }
                                {isRegister && 
                                    <TextField
                                        type="text"
                                        required
                                        label="Name"
                                        variant="outlined"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                }
                                <TextField
                                    type="email"
                                    required
                                    label="Email"
                                    variant="outlined"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <TextField
                                    type="password"
                                    required
                                    label="Password"
                                    variant="outlined"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                {isRegister &&
                                    <TextField
                                        type="password"
                                        required
                                        label="Confirm Password"
                                        variant="outlined"
                                        value={passwordConfirm}
                                        onChange={(e) => setPasswordConfirm(e.target.value)}
                                    />
                                }
                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    disabled={loading}
                                    style={{ marginTop: '20px', backgroundColor: '#ff9999', color: '#fff' }} // Màu đỏ nhẹ cho nút Đăng Nhập và Đăng Kí
                                >
                                    {loading ? 
                                        <CircularProgress size={24} color="inherit" /> :
                                        isRegister ? 'Đăng Kí' : 'Đăng Nhập'
                                    }
                                </Button>
                                <Button
                                    onClick={handleSwitch}
                                    variant="text"
                                    style={{ marginTop: '10px' }}
                                >
                                    {isRegister ? 'Already have an account? Login' : 'Don\'t have an account? Register'}
                                </Button>
                            </form>
                        </div>
                    </Modal>
                </>
            ) : (
                <Logout />
            )}
        </React.Fragment>
    );
}

const mapStateToProps = state => ({
    showAuth: state.show_auth
});

const mapDispatchToProps = dispatch => ({
    addUser: (user) => dispatch({ type: 'USER', value: user }),
    removeUser: () => dispatch({ type: 'USER', value: null }),
    hideAuth: () => dispatch({ type: 'AUTH_CONTROL', value: false })
});

export default connect(mapStateToProps, mapDispatchToProps)(Auth);
