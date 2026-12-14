import { Router } from 'express';
import Deployment from './Deployment.js';

const router = Router();

router.get('/', async (req, res) => {
  const deployments = await Deployment.find().sort({ createdAt: -1 });
  res.json(deployments);
});

// Newest successful version of each service in each environment
router.get('/last-good', async (req, res) => {
  const results = await Deployment.aggregate([
    { $match: { status: 'success' } },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: { service: '$service', environment: '$environment' },
        version: { $first: '$version' },
      },
    },
    { $sort: { '_id.service': 1, '_id.environment': 1 } },
  ]);
  res.json(results);
});

router.post('/', async (req, res) => {
  const { service, version, environment } = req.body ?? {};

  // Validate service
  if (!service || !service.trim()) {
    return res.status(400).json({ message: 'Service is required' });
  }
  if (service.trim().length > 60) {
    return res.status(400).json({ message: 'Service must be 60 characters or fewer' });
  }

  // Validate version
  if (!version || !version.trim()) {
    return res.status(400).json({ message: 'Version is required' });
  }
  if (version.trim().length > 30) {
    return res.status(400).json({ message: 'Version must be 30 characters or fewer' });
  }

  // Validate environment
  const validEnvironments = ['dev', 'staging', 'production'];
  if (!environment || !validEnvironments.includes(environment)) {
    return res.status(400).json({ message: 'Environment must be one of: dev, staging, production' });
  }

  const deployment = await Deployment.create({ service: service.trim(), version: version.trim(), environment });
  res.status(201).json(deployment);
});

router.patch('/:id', async (req, res) => {
  const deployment = await Deployment.findByIdAndUpdate(
    req.params.id,
    { status: req.body?.status },
    { new: true, runValidators: true }
  );
  if (!deployment) {
    return res.status(404).json({ message: 'Deployment not found' });
  }
  res.json(deployment);
});

export default router;
