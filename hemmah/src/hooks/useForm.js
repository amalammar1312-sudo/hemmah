import { useState } from 'react';

export default function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    setSubmitError('');
    try {
      await onSubmit(values);
      setValues(initialValues);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setSubmitError(err.message);
      setStatus('error');
    }
  };

  return { values, errors, status, submitError, handleChange, handleSubmit };
}
