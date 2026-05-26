import ApplicationRepositories from '../repositories/application-repositories.js';
import JobRepositories from '../../jobs/repositories/job-repositories.js';
import ProducerService from '../../../queue/producer.js';
import response from '../../../utils/response.js';
import { NotFoundError, AuthorizationError, InvariantError } from '../../../exceptions/index.js';

export const createApplication = async (req, res) => {
  const { job_id, cover_letter } = req.validated;
  const { id: userId } = req.user;

  const job = await JobRepositories.getJobById(job_id);
  if (!job) throw new NotFoundError('Lowongan tidak ditemukan');

  const isDuplicate = await ApplicationRepositories.checkDuplicateApplication(job_id, userId);
  if (isDuplicate) throw new InvariantError('Anda sudah melamar pekerjaan ini');

  const application = await ApplicationRepositories.createApplication({
    jobId: job_id, userId, coverLetter: cover_letter,
  });

  try {
    await ProducerService.sendApplicationNotification(application.id);
  } catch (err) {
    console.error('RabbitMQ send failed (non-fatal):', err.message);
  }

  return response(res, 201, 'Lamaran berhasil dikirim', application);
};

export const getApplications = async (req, res) => {
  const applications = await ApplicationRepositories.getApplications();
  return response(res, 200, 'Daftar lamaran berhasil ditampilkan', { applications });
};

export const getApplicationById = async (req, res) => {
  const { id } = req.params;
  const result = await ApplicationRepositories.getApplicationById(id);
  if (!result) throw new NotFoundError('Lamaran tidak ditemukan');

  const { _fromCache, ...application } = result;

  res.set('X-Data-Source', _fromCache ? 'cache' : 'database');

  return response(res, 200, 'Lamaran berhasil ditampilkan', application);
};

export const getApplicationsByUser = async (req, res) => {
  const { userId } = req.params;
  const result = await ApplicationRepositories.getApplicationsByUserId(userId);

  res.set('X-Data-Source', result._fromCache ? 'cache' : 'database');

  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications: result.data });
};

export const getApplicationsByJob = async (req, res) => {
  const { jobId } = req.params;
  const result = await ApplicationRepositories.getApplicationsByJobId(jobId);

  res.set('X-Data-Source', result._fromCache ? 'cache' : 'database');

  return response(res, 200, 'Lamaran berhasil ditampilkan', { applications: result.data });
};

export const updateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.validated;
  const { id: userId } = req.user;

  const application = await ApplicationRepositories.getApplicationById(id);
  if (!application) throw new NotFoundError('Lamaran tidak ditemukan');

  const isJobOwner = await JobRepositories.verifyJobOwner(application.job_id, userId);
  if (!isJobOwner) throw new AuthorizationError('Anda tidak berhak mengubah status lamaran ini');

  const updated = await ApplicationRepositories.updateApplicationStatus({ id, status });
  return response(res, 200, 'Status lamaran berhasil diperbarui', updated);
};

export const deleteApplication = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;

  const isOwner = await ApplicationRepositories.verifyApplicationOwner(id, userId);
  if (!isOwner) throw new AuthorizationError('Anda tidak berhak menghapus lamaran ini');

  const deleted = await ApplicationRepositories.deleteApplication(id);
  if (!deleted) throw new NotFoundError('Lamaran tidak ditemukan');

  return response(res, 200, 'Lamaran berhasil dihapus', deleted);
};
