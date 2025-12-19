import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Author from './Pages/Author';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/author/:authorSlug" element={<Author />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
