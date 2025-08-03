// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/Home/HomePage';
import WealthHubHomepage from './components/Home/WealthHubHomepage.jsx';
import AnimatedLogin from './components/Login/AnimatedLogin';
import AnimatedSignup from './components/SignUp/AnimatedSignup';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/" element={<WealthHubHomepage />} />
        <Route path="/login" element={<AnimatedLogin />} />
        <Route path="/signup" element={<AnimatedSignup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;