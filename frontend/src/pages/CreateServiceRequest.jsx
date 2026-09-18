import { useEffect, useState } from 'react';
import { createServiceRequestApi } from '../api/serviceRequest.api';
import { getDepartmentsApi } from '../api/department.api';

const CreateServiceRequest = () => {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    dept_id: '',
    request_type: '',
    details: '',
    latitude: '',
    longitude: '',
    address: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getDepartmentsApi().then(setDepartments);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await createServiceRequestApi({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude)
      });
      setMessage('Service request submitted');
    } catch {
      setMessage('Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Create Service Request</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <select name="dept_id" onChange={handleChange} required>
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <input name="request_type" placeholder="Request Type" onChange={handleChange} required />
        <textarea name="details" placeholder="Details" onChange={handleChange} />
        <input name="latitude" placeholder="Latitude" onChange={handleChange} required />
        <input name="longitude" placeholder="Longitude" onChange={handleChange} required />
        <input name="address" placeholder="Address" onChange={handleChange} />

        <button disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default CreateServiceRequest;
