import { useDispatch, useSelector } from 'react-redux';
import { saveProfile } from '../../features/onboarding/onboardingSlice';
import type { RootState } from '../../app/store';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import '../../App.css';

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .required('Name is required'),

  age: Yup.string()
    .matches(/^[0-9]+$/, 'Age must contain only numbers')
    .test('min-age', 'Age must be at least 18', (value) =>
      value ? Number(value) >= 18 : false,
    )
    .required('Age is required'),

  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),

  profilePic: Yup.string()
    .url('Enter a valid URL')
    .required('Profile picture URL is required'),
});

const Profile = () => {
  const dispatch = useDispatch();
  const savedProfile = useSelector(
    (state: RootState) => state.onboarding.profile,
  );

  return (
    <Formik
      initialValues={{
        name: savedProfile.name || '',
        age: savedProfile.age || '',
        email: savedProfile.email || '',
        profilePic: savedProfile.profilePic || '',
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        dispatch(saveProfile(values));
      }}
    >
      {({ isSubmitting }) => (
        <div className="page-container">
          <Form className="form-card">
            <h2>Personal Profile</h2>

            <div className="form-group">
              <Field name="name" placeholder="Name" />
              <ErrorMessage name="name" component="div" className="error" />
            </div>

            <div className="form-group">
              <Field name="age" type="number" placeholder="Age" />
              <ErrorMessage name="age" component="div" className="error" />
            </div>

            <div className="form-group">
              <Field name="email" placeholder="Email" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="form-group">
              <Field name="profilePic" placeholder="Profile Picture URL" />
              <ErrorMessage
                name="profilePic"
                component="div"
                className="error"
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              Next
            </button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default Profile;
