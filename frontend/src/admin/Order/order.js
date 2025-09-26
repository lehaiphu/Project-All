import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Modal, Spinner, Alert } from 'react-bootstrap';
import { Pagination } from 'react-bootstrap';
import { Typography } from '@mui/material';

const OrderList = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [orderIdToDelete, setOrderIdToDelete] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchOrders(currentPage);
    }, [currentPage]);

    const fetchOrders = async (page) => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/vnpayment/orders?page=${page}`);
            if (response.data && response.data.data) {
                setOrders(response.data.data);
                setTotalPages(response.data.last_page);
            } else {
                throw new Error('Cấu trúc phản hồi không hợp lệ');
            }
        } catch (error) {
            setError('Lỗi khi lấy đơn hàng: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteOrder = async (orderId) => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/vnpayment/orders/${orderId}`);
            setOrders(orders.filter(order => order.id !== orderId));
            setSuccessMessage('Đã xóa đơn hàng thành công.');
            handleCloseDeleteModal();
        } catch (error) {
            setError('Lỗi khi xóa đơn hàng: ' + error.message);
        }
    };

    const handleShowDeleteModal = (orderId) => {
        setOrderIdToDelete(orderId);
        setShowDeleteModal(true);
    };

    const handleCloseDeleteModal = () => {
        setShowDeleteModal(false);
        setOrderIdToDelete(null);
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="container mt-5">
            <Typography variant="h4" className="text-center mb-4">
                Trang Quản lý Đơn hàng
            </Typography>

            {loading && (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            )}
            {error && (
                <Alert variant="info">
                    {error}
                </Alert>
            )}
            {successMessage && (
                <Alert variant="success">
                    {successMessage}
                </Alert>
            )}
            
            <div className="card shadow">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped table-bordered mb-0 text-center">
                            <thead className="bg-secondary text-white">
                                <tr>
                                    <th>ID</th>
                                    <th>Số tiền</th>
                                    <th>Ngân hàng</th>
                                    <th>Mã giao dịch</th>
                                    <th>Loại thẻ</th>
                                    <th>Trạng thái</th>
                                    <th>Ngày </th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.length > 0 ? (
                                    orders.map((order) => (
                                        <tr key={order.id}>
                                            <td>{order.id}</td>
                                            <td>{order.amount.toLocaleString()} VND</td>
                                            <td>{order.bank_code}</td>
                                            <td>{order.bank_tran_no}</td>
                                            <td>{order.card_type}</td>
                                            <td>{order.order_info}</td>
                                            <td>{order.pay_date}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7">Không có đơn hàng nào</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <div className="mt-4">
                <Pagination>
                    {[...Array(totalPages)].map((_, index) => (
                        <Pagination.Item
                            key={index}
                            active={index + 1 === currentPage}
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </Pagination.Item>
                    ))}
                </Pagination>
            </div>
            
            <Modal show={showDeleteModal} onHide={handleCloseDeleteModal}>
                <Modal.Header closeButton className="bg-warning text-dark">
                    <Modal.Title>Xác nhận Xóa đơn hàng</Modal.Title>
                </Modal.Header>
                <Modal.Body>Bạn có chắc chắn muốn xóa đơn hàng này?</Modal.Body>
                <Modal.Footer>
                    <Button variant="outline-secondary" onClick={handleCloseDeleteModal}>
                        Quay lại
                    </Button>
                    <Button variant="outline-danger" onClick={() => deleteOrder(orderIdToDelete)}>
                        Xóa
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default OrderList;
