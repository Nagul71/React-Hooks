import { useState } from 'react'
import UseContext from './Components/UseContext'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import UseState from './Components/UseState'
import UseEffect from './Components/UseEffect'
import Home from './Components/Home'
import UseRef from './Components/UseRef'
import UseReducer from './Components/UseReducer'
import UseMemo from './Components/UseMemo'
import UseCallBack from './Components/UseCallBack'
import UseLayOut from './Components/UseLayOut'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/usecontext" element={<UseContext/>}/>
      <Route path="/usestate" element={<UseState/>}/>
      <Route path="/useffect" element={<UseEffect/>}/>
      <Route path="/useref" element={<UseRef/>}/>
      <Route path="/usereducer" element={<UseReducer/>}/>
      <Route path="/usememo" element={<UseMemo/>}/>
      <Route path="/usecallback" element={<UseCallBack/>}/>
      <Route path="/uselayout" element={<UseLayOut/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
