import JobRepositories from '../repositories/job-repositories.js';
import CompanyRepositories from '../../companies/repositories/company-repositories.js';
import response from '../../../utils/response.js';
import {
  NotFoundError,
  AuthorizationError,
} from '../../../exceptions/index.js';

export const createJob = async (req, res) => {
  const { id: ownerId } = req.user;
  const jobData = { ...req.validated, ownerId };

  const company = await CompanyRepositories.getCompanyById(jobData.company_id);
  if (!company) throw new NotFoundError('Perusahaan tidak ditemukan');

  const job = await JobRepositories.createJob(jobData);
  return response(res, 201, 'Lowongan berhasil ditambahkan', job);
};

export const getJobs = async (req, res) => {
  const { title, 'company-name': companyName } = req.query;
  const jobs = await JobRepositories.getJobs({ title, companyName });
  return response(res, 200, 'Daftar lowongan berhasil ditampilkan', { jobs });
};

export const getJobById = async (req, res) => {
  const { id } = req.params;
  const job = await JobRepositories.getJobById(id);
  if (!job) throw new NotFoundError('Lowongan tidak ditemukan');
  return response(res, 200, 'Lowongan berhasil ditampilkan', job);
};

export const getJobsByCompany = async (req, res) => {
  const { companyId } = req.params;
  const jobs = await JobRepositories.getJobsByCompany(companyId);
  return response(res, 200, 'Lowongan berhasil ditampilkan', { jobs });
};

export const getJobsByCategory = async (req, res) => {
  const { categoryId } = req.params;
  const jobs = await JobRepositories.getJobsByCategory(categoryId);
  return response(res, 200, 'Lowongan berhasil ditampilkan', { jobs });
};

export const updateJob = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;

  const existing = await JobRepositories.getJobById(id);
  if (!existing) throw new NotFoundError('Lowongan tidak ditemukan');
  if (existing.owner_id !== userId)
    throw new AuthorizationError('Anda tidak berhak mengubah lowongan ini');

  const job = await JobRepositories.updateJob({ id, ...req.validated });
  return response(res, 200, 'Lowongan berhasil diperbarui', job);
};

export const deleteJob = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;

  const existing = await JobRepositories.getJobById(id);
  if (!existing) throw new NotFoundError('Lowongan tidak ditemukan');
  if (existing.owner_id !== userId)
    throw new AuthorizationError('Anda tidak berhak menghapus lowongan ini');

  const deleted = await JobRepositories.deleteJob(id);
  return response(res, 200, 'Lowongan berhasil dihapus', deleted);
};
