import {Routes, Route, Navigate} from "react-router-dom"
import './App.css'
import StudentLayout from './components/layout/StudentLayout';
import Dashboard from './pages/Dashboard';
const App=()=>{
  return(
<Routes>
  <Route path="/student" element={<StudentLayout />}>
  <Route index element={<Dashboard />}/>
  </Route>
  <Route path="*" element={<Navigate to="/student" replace />} />
</Routes>
    
  )

}
export default App;