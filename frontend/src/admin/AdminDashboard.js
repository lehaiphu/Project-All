import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Grid, Box, IconButton, Menu, MenuItem, CssBaseline } from '@mui/material';
import { AccountCircle, ExitToApp, Home, AddShoppingCart, AccountTree, Group } from '@mui/icons-material';
import { useAuth } from './AuthContext';

function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />
      
      {/* Sidebar */}
      <aside style={{
        width: 250,
        backgroundColor: '#1e88e5',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px',
      }}>
        <Typography variant="h6" style={{ marginBottom: '20px', fontWeight: 'bold' }}>Bảng Điều Khiển</Typography>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              { text: 'Tổng Doanh Thu', link: '/admin/thongke' },
              { text: 'Sản phẩm', link: '/admin/products' },
              { text: 'Quản lý danh mục', link: '/admin/categories' },
              { text: 'Người dùng', link: '/admin/users' },
              { text: 'Đơn hàng', link: '/admin/order' },
            ].map((item, index) => (
              <li key={index}>
                <Link to={item.link} style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  padding: '10px 0',
                  display: 'block',
                  transition: 'background 0.3s',
                  '&:hover': { backgroundColor: '#3949ab' },
                }}>
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flexGrow: 1, padding: '20px', backgroundColor: '#f5f5f5' }}>
        <AppBar position="static" style={{ backgroundColor: '#1e88e5' }}>
          <Toolbar>
            <Typography variant="h6" style={{ flexGrow: 1 }}>Quản lý Hệ Thống</Typography>
            <IconButton onClick={handleMenuClick} color="inherit">
              <AccountCircle />
            </IconButton>
          </Toolbar>
        </AppBar>

        <Container style={{ marginTop: '20px' }}>
          <Box p={4} bgcolor="#fff" borderRadius={4} boxShadow={3}>
            <Outlet />
          </Box>
        </Container>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleLogout}>
            <ExitToApp style={{ marginRight: 8 }} /> Đăng xuất
          </MenuItem>
        </Menu>
      </main>
    </div>
  );
}

export default AdminDashboard;
