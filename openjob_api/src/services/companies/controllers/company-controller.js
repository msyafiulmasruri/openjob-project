import CompanyRepositories from '../repositories/company-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError, AuthorizationError } from '../../../exceptions/index.js';

export const createCompany = async (req, res) => {
  const { name, description, location, website } = req.validated;
  const { id: ownerId } = req.user;
  const company = await CompanyRepositories.createCompany({ name, description, location, website, ownerId });
  return response(res, 201, 'Perusahaan berhasil ditambahkan', company);
};

export const getCompanies = async (req, res) => {
  const companies = await CompanyRepositories.getCompanies();
  return response(res, 200, 'Daftar perusahaan berhasil ditampilkan', { companies });
};

export const getCompanyById = async (req, res) => {
  const { id } = req.params;
  const result = await CompanyRepositories.getCompanyById(id);
  if (!result) throw new NotFoundError('Perusahaan tidak ditemukan');

  const { _fromCache, ...company } = result;

  res.set('X-Data-Source', _fromCache ? 'cache' : 'database');

  return response(res, 200, 'Perusahaan berhasil ditampilkan', company);
};

export const updateCompany = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;
  const { name, description, location, website } = req.validated;

  const existing = await CompanyRepositories.getCompanyById(id);
  if (!existing) throw new NotFoundError('Perusahaan tidak ditemukan');
  if (existing.owner_id !== userId)
    throw new AuthorizationError('Anda tidak berhak mengubah perusahaan ini');

  const company = await CompanyRepositories.updateCompany({ id, name, description, location, website });
  return response(res, 200, 'Perusahaan berhasil diperbarui', company);
};

export const deleteCompany = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;

  const existing = await CompanyRepositories.getCompanyById(id);
  if (!existing) throw new NotFoundError('Perusahaan tidak ditemukan');
  if (existing.owner_id !== userId)
    throw new AuthorizationError('Anda tidak berhak menghapus perusahaan ini');

  const deleted = await CompanyRepositories.deleteCompany(id);
  return response(res, 200, 'Perusahaan berhasil dihapus', deleted);
};
