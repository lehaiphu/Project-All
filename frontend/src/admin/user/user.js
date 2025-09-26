import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Button, Modal, Spinner, Alert, Table } from 'react-bootstrap';
import { Pagination } from 'react-bootstrap';
import { Typography } from '@mui/material';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [userIdToDelete, setUserIdToDelete] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchUsers(currentPage);
    }, [currentPage]);

    const fetchUsers = async (page) => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/users?page=${page}`);
            if (response.data && response.data.data) {
                setUsers(response.data.data);
                setTotalPages(response.data.last_page);
            } else {
                throw new Error('Invalid response structure');
            }
        } catch (error) {
            setError('Error fetching users: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (userId) => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/users/${userId}`);
            setUsers(users.filter(user => user.id !== userId));
            setSuccessMessage('Đã xóa người dùng thành công.');
            handleCloseDeleteModal();
        } catch (error) {
            setError('Error deleting user: ' + error.message);
        }
    };

    const handleShowDeleteModal = (userId) => {
        setUserIdToDelete(userId);
        setShowDeleteModal(true);
    };

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
        setUserIdToDelete(null);
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="container mt-5">
            <Typography variant="h4" className="text-center mb-4 text-primary">
                Trang Quản lý Người dùng
            </Typography>
            {loading && (
                <div className="text-center">
                    <Spinner animation="border" variant="primary" />
                </div>
            )}
            {error && <Alert variant="danger">{error}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}

            <div className="card shadow border-primary">
                <div className="card-body">
                    <Table striped bordered hover responsive>
                        <thead style={{ backgroundColor: '#007bff', color: 'white' }}>
                            <tr>
                                <th>ID</th>
                                <th>Tên</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? (
                                users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="text-center">Không có người dùng nào</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination>
                    {[...Array(totalPages)].map((_, index) => (
                        <Pagination.Item
                            key={index}
                            active={index + 1 === currentPage}
                            onClick={() => handlePageChange(index + 1)}
                            style={{ backgroundColor: index + 1 === currentPage ? '#007bff' : 'white', color: index + 1 === currentPage ? 'white' : 'black' }}
                        >
                            {index + 1}
                        </Pagination.Item>
                    ))}
                </Pagination>
            </div>

            <Modal show={showDeleteModal} onHide={handleCloseDeleteModal}>
                <Modal.Header closeButton style={{ backgroundColor: '#ffc107', color: 'black' }}>
                    <Modal.Title>Xác nhận Xóa người dùng</Modal.Title>
                </Modal.Header>
                <Modal.Body>Bạn có chắc chắn muốn xóa người dùng này?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseDeleteModal}>
                        Quay lại
                    </Button>
                    <Button variant="danger" onClick={() => deleteUser(userIdToDelete)}>
                        Xóa
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default UserList;
