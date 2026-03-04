import Header from './component/Header/Header.jsx'
import Footer from './component/Footer/Footer.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import FlimDetail from './pages/FlimDetail/FlimDetail.jsx'
import Login from './pages/Login/Login.jsx'
import Register from './pages/Register/Register.jsx'
import Premium from './pages/Premium/Premium.jsx'
import Payment from './pages/Payment/Payment.jsx'
import Movies from './pages/Movies/Movies.jsx'
function App() {
  return (
    <> 
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/film/:id" element={<FlimDetail />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/payment" element={<Payment />} /> //Thanh toán gói Premium
      </Routes>
      <Footer />
    </>
  )
}

export default App
