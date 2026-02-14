import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateBlog from "./pages/CreateBlog";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
         <Routes>
            <Route path= '/getall' element={<HomePage/>} />
            <Route path= '/create' element={<CreateBlog/>} />
         </Routes>        
      </div>
    </Router>
  )
}

export default App;