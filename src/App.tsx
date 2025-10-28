import {Routes, Route} from 'react-router-dom'
import { Home } from './pages/Home'
import { Store } from './pages/Store'
import { About } from './pages/About'
import Navbar  from './component/Navbar'

function App(){
  return <>
  <Navbar/>
  <h1>hii there</h1>
  <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/store' element={<Store/>} />
    <Route path='/about' element={<About/>} />
  </Routes>
  </>
}

export default App
