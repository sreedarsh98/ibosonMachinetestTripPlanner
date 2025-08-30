import './App.css'
import {
  BrowserRouter,
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation
} from "react-router-dom";
import Dashboard from './Components/Dashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {/* <Route path="/details/:id" element={<Details />} /> */}
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
