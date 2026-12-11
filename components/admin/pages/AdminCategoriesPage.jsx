import { useState } from 'react';
import { Edit3, Eye, Plus, Tags, Trash2, X } from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { CATEGORY_IMAGE_MAP, onBouquetImageError, resolveBouquetImage } from '../../../lib/bouquetImages';
import { formatIDR } from '../../../lib/formatters';

export default function AdminCategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useAdminData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/images/bouquets/flower-bouquet.jpg');
  const [viewCategoryModal, setViewCategoryModal] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setImage('/images/bouquets/custom-bouquet.svg');
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setName(cat.name);
    setDescription(cat.description || '');
    setImage(resolveBouquetImage({ image: cat.image, categoryId: cat.id, name: cat.name }));
    setModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      updateCategory(editing.id, { name: name.trim(), description: description.trim(), image });
    } else {
      addCategory({ name: name.trim(), description: description.trim(), image });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-[#BAE6FD] bg-gradient-to-r from-[#FFFFFF] via-[#F0F9FF] to-[#FFF1F2] p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#172554] text-white shadow-sm">
            <Tags className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0F172A]">
              10 Kategori Utama Buket AVELORA
            </h2>
            <p className="text-xs text-[#64748B]">
              Foto kategori seragam, deskripsi lengkap, dan jumlah produk terhitung otomatis.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#172554] to-[#F43F5E] px-5 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          Tambah Kategori
        </button>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <div
              key={cat.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#172554] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F9FF]">
                <img
                  src={resolveBouquetImage({ image: cat.image, categoryId: cat.id, name: cat.name })}
                  alt={cat.name}
                  onError={onBouquetImageError}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#1E3A8A] shadow-sm">
                  {count} Produk
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-extrabold text-[#0F172A]">{cat.name}</h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-[#64748B]">
                  {cat.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3">
                  <button
                    type="button"
                    onClick={() => setViewCategoryModal(cat)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F0F9FF] px-3 py-2 text-[11px] font-bold text-[#1E3A8A] hover:bg-[#172554] hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Lihat Produk
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] p-2 text-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
                    title="Edit Kategori"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  {count === 0 && (
                    <button
                      type="button"
                      onClick={() => deleteCategory(cat.id)}
                      className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-2 text-[#B91C1C] hover:bg-[#EF4444] hover:text-white"
                      title="Hapus Kategori Kosong"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Products Preview Modal */}
      {viewCategoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setViewCategoryModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase text-[#F43F5E]">Daftar Isi Kategori</p>
                <h4 className="font-display text-xl font-extrabold text-[#0F172A]">
                  {viewCategoryModal.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setViewCategoryModal(null)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {products.filter((p) => p.category === viewCategoryModal.name).length === 0 ? (
                <p className="rounded-2xl bg-[#F8FAFC] p-6 text-center text-xs text-[#64748B]">
                  Belum ada produk pada kategori ini.
                </p>
              ) : (
                products
                  .filter((p) => p.category === viewCategoryModal.name)
                  .map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveBouquetImage(p)}
                          alt={p.name}
                          onError={onBouquetImageError}
                          className="h-12 w-12 rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-[#0F172A]">{p.name}</p>
                          <p className="text-[11px] text-[#64748B]">
                            {p.type} • Stok {p.stock}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-[#1E3A8A]">
                        {formatIDR(p.price)}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Category Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
              <h4 className="font-display text-lg font-extrabold text-[#0F172A]">
                {editing ? 'Edit Kategori Buket' : 'Tambah Kategori Baru'}
              </h4>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAFC] p-3">
                <img
                  src={image}
                  alt="Preview kategori"
                  onError={onBouquetImageError}
                  className="h-16 w-20 rounded-xl object-cover"
                />
                <div className="flex-1 space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full text-[11px]"
                  />
                  <select
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-semibold"
                  >
                    {Object.entries(CATEGORY_IMAGE_MAP)
                      .filter(([k]) => k.includes('bouquet'))
                      .map(([k, path]) => (
                        <option key={k} value={path}>
                          Preset: {k}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Nama Kategori</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs font-medium"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Deskripsi</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-2xl border border-[#CBD5E1] p-3 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-2xl border border-[#CBD5E1] px-4 py-2 text-xs font-bold text-[#475569]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] px-5 py-2 text-xs font-extrabold text-white"
                >
                  Simpan Kategori
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
