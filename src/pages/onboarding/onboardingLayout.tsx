import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';
import Profile from './Profile';
import Songs from './Songs';
import Payment from './Payment';
import Success from './Success';

const OnboardingLayout = () => {
  const step = useSelector((state: RootState) => state.onboarding.step);

  switch (step) {
    case 1:
      return <Profile />;
    case 2:
      return <Songs />;
    case 3:
      return <Payment />;
    case 4:
      return <Success />;
    default:
      return null;
  }
};

export default OnboardingLayout;
