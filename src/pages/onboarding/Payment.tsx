import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { savePayment } from '../../features/onboarding/onboardingSlice';
import type { RootState } from '../../app/store';

const validationSchema = Yup.object({
  cardNumber: Yup.string()
    .length(16, 'Card number must be exactly 16 digits')
    .required('Card number is required'),

  expiry: Yup.string()
    .length(4, 'Expiry must be MMYY')
    .required('Expiry is required'),

  cvv: Yup.string()
    .length(3, 'CVV must be exactly 3 digits')
    .required('CVV is required'),
});

const allowOnlyNumbers = (e: React.FormEvent<HTMLInputElement>) => {
  e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '');
};

const Payment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const savedPayment = useSelector(
    (state: RootState) => state.onboarding.payment,
  );

  return (
    <Formik
      initialValues={{
        cardNumber: savedPayment?.cardNumber || '',
        expiry: savedPayment?.expiry || '',
        cvv: savedPayment?.cvv || '',
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        dispatch(savePayment(values));
        toast.success('Onboarding completed successfully 🎉');
        setTimeout(() => navigate('/home'), 2000);
      }}
    >
      {() => (
        <div className="page-container">
          <Form className="form-card">
            <h2>Payment Information</h2>

            <div className="form-group">
              <Field
                name="cardNumber"
                placeholder="Card Number"
                inputMode="numeric"
                maxLength={16}
                onInput={allowOnlyNumbers}
              />
              <ErrorMessage name="cardNumber">
                {(msg) => <div style={{ color: 'red' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <div className="form-group">
              <Field
                name="expiry"
                placeholder="MMYY"
                inputMode="numeric"
                maxLength={4}
                onInput={allowOnlyNumbers}
              />
              <ErrorMessage name="expiry">
                {(msg) => <div style={{ color: 'red' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <div className="form-group">
              <Field
                name="cvv"
                type="password"
                placeholder="CVV"
                inputMode="numeric"
                maxLength={3}
                onInput={allowOnlyNumbers}
              />
              <ErrorMessage name="cvv">
                {(msg) => <div style={{ color: 'red' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <button type="submit">Finish</button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default Payment;
