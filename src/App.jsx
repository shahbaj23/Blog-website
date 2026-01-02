import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import Signin from './pages/Signin'
import Register from './pages/Register'
import Blogs from './pages/Blogs'
import CreateBlog from './pages/CreateBlog'
import BlogDetails from './pages/BlogDetails'
import BecomeAuthor from './pages/BacomeAuthor'
import Authors from './pages/Authors'
import AuthorsPost from './pages/AuthorsPost'
import YourBlog from './pages/YourBlog'
import Footer from './components/Footer'
import Profile from './pages/Profile'
import About from './pages/About'
import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className=''>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/blogs' element={<Blogs />} />
        <Route path='/about' element={<About />} />
        <Route path='/create' element={<CreateBlog />} />
        <Route path='/create/:id' element={<CreateBlog />} />
        <Route path='/login' element={<Signin />} />
        <Route path='/register' element={<Register />} />
        <Route path='/blog/:id' element={<BlogDetails />} />
        <Route path='/become-author/:id' element={<BecomeAuthor />} />
        <Route path='/authors' element={<Authors />} />
        <Route path='/author/:id' element={<AuthorsPost />} />
        <Route path='/yourBlog/:id' element={<YourBlog />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App