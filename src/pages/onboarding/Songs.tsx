import { Formik, Form, Field } from 'formik';
import { useDispatch } from 'react-redux';
import { saveSongs } from '../../features/onboarding/onboardingSlice';
import '../../App.css';

const Songs = () => {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{ song: '', songs: [] as string[] }}
      onSubmit={(values) => {
        dispatch(saveSongs(values.songs));
      }}
    >
      {({ values, setFieldValue }) => (
        <div className="page-container">
          <Form className="form-card">
            <h2>Favorite Songs</h2>

            <div className="form-group">
              <Field name="song" placeholder="Enter song name" />
            </div>

            <button
              type="button"
              onClick={() => {
                if (!values.song.trim()) return;

                setFieldValue('songs', [...values.songs, values.song.trim()]);
                setFieldValue('song', '');
              }}
            >
              Add Song
            </button>

            <ul>
              {values.songs.map((song, index) => (
                <li key={index}>{song}</li>
              ))}
            </ul>

            <button type="submit" disabled={values.songs.length === 0}>
              Next
            </button>
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default Songs;
