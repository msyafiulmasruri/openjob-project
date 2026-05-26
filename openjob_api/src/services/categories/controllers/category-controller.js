import CategoryRepositories from '../repositories/category-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError } from '../../../exceptions/index.js';

export const createCategory = async (req, res) => {
  const { name, description } = req.validated;
  const category = await CategoryRepositories.createCategory({
    name,
    description,
  });
  return response(res, 201, 'Kategori berhasil ditambahkan', category);
};

export const getCategories = async (req, res) => {
  const categories = await CategoryRepositories.getCategories();
  return response(res, 200, 'Daftar kategori berhasil ditampilkan', {
    categories,
  });
};

export const getCategoryById = async (req, res) => {
  const { id } = req.params;
  const category = await CategoryRepositories.getCategoryById(id);
  if (!category) throw new NotFoundError('Kategori tidak ditemukan');
  return response(res, 200, 'Kategori berhasil ditampilkan', category);
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.validated;
  const category = await CategoryRepositories.updateCategory({
    id,
    name,
    description,
  });
  if (!category) throw new NotFoundError('Kategori tidak ditemukan');
  return response(res, 200, 'Kategori berhasil diperbarui', category);
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  const deleted = await CategoryRepositories.deleteCategory(id);
  if (!deleted) throw new NotFoundError('Kategori tidak ditemukan');
  return response(res, 200, 'Kategori berhasil dihapus', deleted);
};
