import logo from './logo.svg';
import './App.css';
import "./assets/sass/app.scss";
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import Nav from './layouts/Nav';
import Main from './layouts/Main';
import NewsLetter from './layouts/NewsLetter';
import QuickView from './pages/home/QuickView';
import { Routes, Route } from'react-router-dom';
import Home from './layouts/Home';

import ProductDetail from './pages/detail/ProductDetail';
import ShoppingCart from './pages/cart/ShoppingCart';
import AdminDashboard from './admin/AdminDashboard';
import ProductList from './admin/product/list';
import Wishlist from './pages/wishlist/Wishlist';
import EditProduct from './admin/product/edit';
import CreateProduct from './admin/product/create';
import CategoryList from './admin/category/list';
import EditCategory from './admin/category/edit';
import AddCategory from './admin/category/add';
import AdminLogin from './admin/AdminLogin';
import ProductPage from './pages/products/ProductPage';
// import Map from './pages/Map/Map';
import ContactPage from './pages/Contact/contact';
import About from './pages/About/about';
import Thank from './pages/Thank/thank';
import DiaChiForm from './pages/Address/Address';
import Checkout from './pages/checkout/checkout';
import { AuthContext } from './admin/AuthContext';
import UserList from './admin/user/user';
import OrderList from './admin/Order/order';
import RevenueChart from './admin/Order/RevenueChart';




function App() {
  return (
    // <div>
    //   <QuickView />
    //   <Header/>
    //   <Nav/>
    //   <Main />
    //   <NewsLetter/>
    //   <Footer/>
    // </div>
    <Routes>
            <Route path="/" element={<Main/>} />
            <Route path="/product" element={<ProductPage/>} />
            <Route path='/detailProduct/:productId' element={<ProductDetail/>}/>
            <Route path='/wishlist' element={<Wishlist />} />
            <Route path='/shopping-cart' element={<ShoppingCart/>} />
            <Route path='/checkout' element={<Checkout/>} />
          
            {/* <Route path='/map' element={<Map />} /> */}
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/about' element={<About />} />
            <Route path="/thank" element={<Thank/>} />
            <Route path="/diachi" element={<DiaChiForm/>} />
            

            {/* Đánh giá */}
        <Route path="/admin/login" element={<AdminLogin />} />
           
          {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />}>
        <Route path="products" element={<ProductList />} />
        <Route path="product/create" element={<CreateProduct />} />
        <Route path="product/edit/:id" element={<EditProduct />} />
        <Route path="categories" element={<CategoryList />} />
        <Route path="categories/edit/:id" element={<EditCategory />} />
        <Route path="categories/add" element={<AddCategory />} />
        <Route path="/admin/users" element={<UserList />} />
        <Route path="/admin/order" element={<OrderList />} />
        <Route path="thongke" element={<RevenueChart />} />


      </Route>
    </Routes>

        
  );
}

export default App;
