import { useEffect, useState } from 'react';
import { request } from './api.js';

const emptyForm = { service: '', version: '', environment: 'dev' };

export default function App() {
  const [deployments, setDeployments] = useState([]);
  const [lastGood, setLastGood] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [filterEnv, setFilterEnv] = useState('all');

  async function load() {
    const [all, good] = await Promise.all([request(), request('/last-good')]);
    setDeployments(all);
    setLastGood(good);
  }

  // Runs an API action, reloads the lists and shows any error
  async function run(action) {
    try {
      setError('');
      await action();
      await load();
    } catch (problem) {
      setError(problem.message);
    }
  }

  useEffect(() => {
    run(async () => {});
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      await request('', { method: 'POST', body: JSON.stringify(form) });
      setForm(emptyForm);
    });
  }

  function changeStatus(id, status) {
    run(() => request(`/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }));
  }

  return (
    <main>
      <h1>DeployLog</h1>
      <form onSubmit={handleSubmit}>
        <input name="service" placeholder="Service" value={form.service} onChange={handleChange} required maxLength={60} />
        <input name="version" placeholder="Version" value={form.version} onChange={handleChange} required maxLength={30} />
        <select name="environment" value={form.environment} onChange={handleChange}>
          <option value="dev">dev</option>
          <option value="staging">staging</option>
          <option value="production">production</option>
        </select>
        <button>Log deployment</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      <h2>Last good versions</h2>
      {lastGood.length === 0 && <p>No successful deployments yet.</p>}
      <ul>
        {lastGood.map((item) => (
          <li key={`${item._id.service}-${item._id.environment}`}>
            {item._id.service} ({item._id.environment}): <strong>{item.version}</strong>
          </li>
        ))}
      </ul>

      <h2>History</h2>

      <label htmlFor="filterEnv">Filter by environment:</label>
      <select id="filterEnv" name="filterEnv" value={filterEnv} onChange={(event) => setFilterEnv(event.target.value)}>
        <option value="all">All</option>
        <option value="dev">dev</option>
        <option value="staging">staging</option>
        <option value="production">production</option>
      </select>

      <div className="scroll">
        <table>
          <thead>
            <tr><th>Service</th><th>Version</th><th>Environment</th><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {(deployments.filter((d) => filterEnv === 'all' || d.environment === filterEnv)).map((deployment) => (
              <tr key={deployment._id}>
                <td>{deployment.service}</td>
                <td>{deployment.version}</td>
                <td>{deployment.environment}</td>
                <td>{new Date(deployment.createdAt).toLocaleString()}</td>
                <td>
                  <select aria-label="Status" value={deployment.status} onChange={(event) => changeStatus(deployment._id, event.target.value)}>
                    <option value="success">Success</option>
                    <option value="failed">Failed</option>
                    <option value="rolled_back">Rolled back</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
