import './App.css';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom';
import AddInventory from './inventory/AddInventory';
import UpdateInventory from './inventory/UpdateInventory';
import ViewInventory from './inventory/viewInventory';


function App() {
  return (
    <div className="App">

    <Router>
       <Navbar/>

      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/addItem" element={<AddInventory />} />
         <Route exact path="/updateItem/:id" element={<UpdateInventory />} />
         <Route exact path="/viewItem/:id" element={<ViewInventory />} />
      </Routes>
    </Router>

    </div>
  );
}

export default App;
