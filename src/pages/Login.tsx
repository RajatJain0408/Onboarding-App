import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

import '../App.css';

const validationSchema = Yup.object({
  username: Yup.string()
    .min(5, 'Username must be at least 5 characters')
    .required('Username is required'),

  password: Yup.string()
    .min(5, 'Password must be at least 5 characters')
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      'Password must contain at least one special character',
    )
    .required('Password is required'),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      validationSchema={validationSchema}
      onSubmit={() => {
        dispatch(loginSuccess());
        navigate('/onboarding');
      }}
    >
      {({ isSubmitting }) => (
        <div className="page-container">
          <Form className="form-card">
            <h2>Login</h2>

            <div className="form-group">
              <Field name="username" placeholder="Username" />
              <ErrorMessage name="username" component="div" className="error" />
            </div>

            <div className="form-group">
              <Field name="password" type="password" placeholder="Password" />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <button type="submit" disabled={isSubmitting}>
              Login
            </button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default Login;
