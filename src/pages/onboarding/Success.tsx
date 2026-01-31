import { useDispatch } from 'react-redux';
import { completeOnboarding } from '../../features/onboarding/onboardingSlice';
import { useNavigate } from 'react-router-dom';

const Success = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Onboarding Completed</h2>
        <button
          onClick={() => {
            dispatch(completeOnboarding());
            navigate('/home');
          }}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Success;
