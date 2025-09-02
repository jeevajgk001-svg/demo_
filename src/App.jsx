import Jeeva from './Task/jeeva'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Todolist from './Task/Newtask/Todolist'

function App() {
 

  return (
    <>
   <BrowserRouter>
    <Routes>
      <Route path="/Jeeva"element={<Jeeva/>} />
      <Route path="/Todolist" element={<Todolist/>} />
    </Routes>
   </BrowserRouter>
      </>
  )
}

export default App
