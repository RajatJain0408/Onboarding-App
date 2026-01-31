import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Home from '../pages/Home';
import OnboardingLayout from '../pages/onboarding/onboardingLayout';

const AppRoutes = () => {
  const onboarding = JSON.parse(localStorage.getItem('onboarding') || '{}');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/onboarding"
          element={
            onboarding.completed ? (
              <Navigate to="/home" />
            ) : (
              <OnboardingLayout />
            )
          }
        />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
