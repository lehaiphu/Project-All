import React, { Component } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { Navigate } from 'react-router-dom';
import Dropdown from 'react-bootstrap/Dropdown';
import Login from './Login';
import Register from './Register';

class Authentication extends Component {
  constructor(props) {
    super(props);

    this.state = {
      user: '',
      redirect: ''
    };

    this.handleClick = this.handleClick.bind(this);
  }

  componentDidMount() {
    const token = localStorage.getItem('token');
    if (token) this.getAuth(token);
  }

  componentDidUpdate(prevProps) {
    if (this.props.user !== prevProps.user) {
      this.setState({ user: this.props.user });
    }
  }

  getAuth(token) {
    axios
      .get('http://127.0.0.1:8000/api/auth', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(result => {
        this.setState({ user: result.data.user });
      })
      .catch(error => {
        this.logout();
      });
  }

  logout() {
    localStorage.removeItem('token');
    this.props.removeUser();
    window.location.reload(); // Refresh the page
  }

  handleClick(e) {
    const linkMap = {
      '1': 'admin/login',
      '2': 'wishlist',
      '3': 'shopping-cart'
    };

    const selectedLink = linkMap[e.target.id];
    if (selectedLink) {
      this.setState({ redirect: selectedLink });
    }
  }

  render() {
    const { redirect } = this.state;

    if (redirect) {
      return <Navigate to={`/${redirect}`} replace={true} />;
    }

    return (
      <>
        {(this.props.user !== 'guest' && localStorage.getItem('token')) ? (
          <li>
            <Dropdown>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                style={{ backgroundColor: '#ff9999', color: '#000' }} // Màu xanh nhạt cho nút dropdown
              >
                <i className="fa fa-user-o"></i>
                <span>{this.state.user.name}</span>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                {/* {this.state.user.role_id !== null && (
                  <Dropdown.Item id="1" onClick={this.handleClick}>Dashboard</Dropdown.Item>
                )} */}
                {/* <Dropdown.Item id="1" onClick={this.handleClick} style={{ color: '#000' }}>
                  My Account
                </Dropdown.Item> */}
                 <Dropdown.Item id="2" onClick={this.handleClick} style={{ color: '#000' }}>
                  Wishlist
                </Dropdown.Item> 
                <Dropdown.Item id="3" onClick={this.handleClick} style={{ color: '#000' }}>
                  Cart
                </Dropdown.Item> 

                <Dropdown.Divider />
                <Dropdown.Item id="5" onClick={() => this.logout()} style={{ color: '#000' }}>
                  <i className="fa fa-sign-out" aria-hidden="true"></i> Log Out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </li>
        ) : (
          <>
            <li><Login label="Đăng nhập" /></li>
            <li><Register label="Đăng kí" /></li>
          </>
        )}
      </>
    );
  }
}

const mapStateToProps = state => ({
  user: state.user_data
});

const mapDispatchToProps = dispatch => ({
  removeUser: () => dispatch({ type: 'USER', value: 'guest' })
});

export default connect(mapStateToProps, mapDispatchToProps)(Authentication);
