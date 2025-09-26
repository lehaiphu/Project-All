import React, { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const CreateProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "",
    brand: "",
    details: "",
    size: "",
    color: "",
    quantity: "",
  });
  const [photos, setPhotos] = useState([]);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [validationError, setValidationError] = useState({});

  // Fetch category options on component mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const { data } = await axios.get(`http://127.0.0.1:8000/api/product/categories`);
        setCategoryOptions(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchOptions();
  }, []);

  // Update form data state on input change
  const changeHandler = (event) => {
    const { name, value, files } = event.target;
    if (name === "photos") {
      setPhotos([...files]);
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  // Function to clean up the image file name
  const cleanFileName = (fileName) => {
    return fileName.replace(/^\d+_/, ""); // Remove leading numbers and underscore
  };

  // Handle form submission
  const createProduct = async (e) => {
    e.preventDefault();
    const submissionData = new FormData();
    Object.entries(formData).forEach(([key, value]) => submissionData.append(key, value));
    
    // Clean file names before appending to FormData
    photos.forEach((photo) => {
      const cleanedFileName = cleanFileName(photo.name);
      const fileWithCleanName = new File([photo], cleanedFileName, { type: photo.type });
      submissionData.append("photos[]", fileWithCleanName);
    });

    try {
      const { data } = await axios.post(`http://127.0.0.1:8000/api/products`, submissionData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      Swal.fire({
        icon: "success",
        text: data.message,
      });
      navigate("/admin/products");
    } catch (error) {
      console.error("Error occurred:", error);
      if (error.response && error.response.status === 422) {
        setValidationError(error.response.data.errors);
      } else {
        Swal.fire({
          text: error.response?.data?.message || "Đã xảy ra lỗi!",
          icon: "error",
        });
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Tạo Sản Phẩm Mới</h4>
              <hr />
              {Object.keys(validationError).length > 0 && (
                <div className="alert alert-danger">
                  <ul className="mb-0">
                    {Object.entries(validationError).map(([key, value]) => (
                      <li key={key}>{value.join(", ")}</li>
                    ))}
                  </ul>
                </div>
              )}
              <Form onSubmit={createProduct}>
                <Row>
                  <Col md={6}>
                    <Form.Group controlId="Name">
                      <Form.Label>Tên sản phẩm</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="Category">
                      <Form.Label>Danh mục</Form.Label>
                      <Form.Control
                        as="select"
                        name="category_id"
                        value={formData.category_id}
                        onChange={changeHandler}
                        required
                      >
                        <option value="">Chọn danh mục</option>
                        {categoryOptions.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="my-3">
                  <Col md={6}>
                    <Form.Group controlId="Price">
                      <Form.Label>Giá</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="Quantity">
                      <Form.Label>Số lượng</Form.Label>
                      <Form.Control
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="my-3">
                  <Col md={6}>
                    <Form.Group controlId="Brand">
                      <Form.Label>Thương hiệu</Form.Label>
                      <Form.Control
                        type="text"
                        name="brand"
                        value={formData.brand}
                        onChange={changeHandler}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="Size">
                      <Form.Label>Kích thước</Form.Label>
                      <Form.Control
                        type="text"
                        name="size"
                        value={formData.size}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="my-3">
                  <Col md={6}>
                    <Form.Group controlId="Color">
                      <Form.Label>Màu sắc</Form.Label>
                      <Form.Control
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="Photos">
                      <Form.Label>Hình ảnh</Form.Label>
                      <Form.Control
                        type="file"
                        name="photos"
                        onChange={changeHandler}
                        multiple
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="my-3">
                  <Col>
                    <Form.Group controlId="Description">
                      <Form.Label>Mô tả</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="description"
                        value={formData.description}
                        onChange={changeHandler}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="my-3">
                  <Col>
                    <Form.Group controlId="Details">
                      <Form.Label>Chi tiết</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="details"
                        value={formData.details}
                        onChange={changeHandler}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Button type="submit" className="btn btn-primary">Tạo sản phẩm</Button>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
