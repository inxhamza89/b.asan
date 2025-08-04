import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Project from './Project';


function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Project />} /> 
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
