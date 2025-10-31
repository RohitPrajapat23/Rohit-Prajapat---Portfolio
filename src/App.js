import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Home from './Home.js'
import About from './About.js'
import Dashbord from './Dashbord.js'
import Profile from './Profile.js'
import Settings from './Settings.js'


import './App.css';


function App() {
  return (
    
      <Router>
      <div>
        
        <nav>
          <Link to="/">Home</Link> |{' '}
          <Link to="/about">About</Link> |{' '}
          <Link to ="/dashbord">Dashbord</Link>
        </nav>

        <hr />

        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />}  />

          <Route path= "/dashbord/*" element={<Dashbord/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="setting" element={<Settings/>}/>
        </Routes>
      </div>
    </Router>
      
    
  );
}


export default App;
