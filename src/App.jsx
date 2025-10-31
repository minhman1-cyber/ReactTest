import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Helloworld from './pages/helloworld'
import Header from './component/header'
import Footer from './component/footer'
import Body from './pages/body'

function App() {

  return (
    <>
      <Header></Header>
      <Routes>
        <Route path='/' Component={Body}></Route>
      </Routes>
      <Footer></Footer>
    </>
  )
}

export default App
