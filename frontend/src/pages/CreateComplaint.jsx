import { useEffect, useState } from 'react';
import { createComplaintApi } from '../api/complaint.api';
import { getDepartmentsApi } from '../api/department.api';

const CreateComplaint = () => {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    dept_id: '',
    category: '',
    description: '',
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
      await createComplaintApi({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude)
      });
      setMessage('Complaint submitted successfully');
      setForm({
        dept_id: '',
        category: '',
        description: '',
        latitude: '',
        longitude: '',
        address: ''
      });
    } catch {
      setMessage('Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-7">

          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Create Complaint</h5>
            </div>

            <div className="card-body">

              {message && (
                <div className={`alert ${
                  message.includes('success') ? 'alert-success' : 'alert-danger'
                }`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <select
                  className="form-select mb-3"
                  name="dept_id"
                  value={form.dept_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>

                <input
                  className="form-control mb-3"
                  name="category"
                  placeholder="Complaint Category"
                  value={form.category}
                  onChange={handleChange}
                  required
                />

                <textarea
                  className="form-control mb-3"
                  name="description"
                  placeholder="Describe the issue"
                  rows="3"
                  value={form.description}
                  onChange={handleChange}
                  required
                />

                <div className="row">
                  <div className="col">
                    <input
                      className="form-control mb-3"
                      name="latitude"
                      placeholder="Latitude"
                      value={form.latitude}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col">
                    <input
                      className="form-control mb-3"
                      name="longitude"
                      placeholder="Longitude"
                      value={form.longitude}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <input
                  className="form-control mb-3"
                  name="address"
                  placeholder="Address (optional)"
                  value={form.address}
                  onChange={handleChange}
                />

                <button
                  className="btn btn-success w-100"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Complaint'}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreateComplaint;
