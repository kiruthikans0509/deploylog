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
  const deployment = await Deployment.create({ service, version, environment });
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
