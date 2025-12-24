
import { Route, Routes } from 'react-router'
import './App.css'
import Aside from './components/Aside'
import Dashboard from './pages/Dashboard'
import AddProduct from './pages/AddProduct'
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { fetchProductsAction, getProductsWithThunk } from './redux/product/action'

function App() {

  const dispatch = useDispatch();
  useEffect(function(){
    dispatch(getProductsWithThunk())
  },[])

  return (
    <>
  <Aside/>
  <div className='content'>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/add-product" element={<AddProduct />} />
    </Routes>
  </div>
    </>
  )
}

export default App
