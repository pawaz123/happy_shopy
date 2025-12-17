import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Plus, Edit, Trash2, X, Image as ImageIcon } from 'lucide-react';
import { Product } from '../../types';

export const AdminProducts = () => {
  const { products, categories, addProduct, updateProduct, removeProduct } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    price: 0,
    mrp: 0,
    stock: 0,
    description: '',
    categoryId: '',
    images: [],
    discount: 0,
    active: true
  });

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        title: '', price: 0, mrp: 0, stock: 0, description: '', categoryId: categories[0]?.id || '', images: [], discount: 0, active: true
      });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({ ...prev, images: [...(prev.images || []), reader.result as string] }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
        ...formData,
        discount: Math.round(((formData.mrp! - formData.price!) / formData.mrp!) * 100),
        rating: editingProduct ? editingProduct.rating : 4.5, // Mock default
        reviewsCount: editingProduct ? editingProduct.reviewsCount : 0,
    } as Product;

    if (editingProduct) {
      await updateProduct(productData);
    } else {
      await addProduct({ ...productData, id: `new_${Date.now()}` });
    }
    setIsModalOpen(false);
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
        ...prev,
        images: prev.images?.filter((_, i) => i !== index)
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button onClick={() => handleOpenModal()} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden border">
                    <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 line-clamp-1 max-w-xs">{product.title}</p>
                    <p className="text-xs text-gray-500">{categories.find(c => c.id === product.categoryId)?.name}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="font-medium">₹{product.price}</div>
                  <div className="text-xs text-gray-400 line-through">₹{product.mrp}</div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock < 20 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`w-2 h-2 rounded-full inline-block mr-2 ${product.active ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                  <span className="text-sm text-gray-600">{product.active ? 'Active' : 'Disabled'}</span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleOpenModal(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit size={18} />
                    </button>
                    <button onClick={() => removeProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                 <input required type="text" className="w-full border rounded-lg p-2" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price</label>
                   <input required type="number" className="w-full border rounded-lg p-2" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">MRP</label>
                   <input required type="number" className="w-full border rounded-lg p-2" value={formData.mrp} onChange={e => setFormData({...formData, mrp: Number(e.target.value)})} />
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                   <input required type="number" className="w-full border rounded-lg p-2" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                   <select className="w-full border rounded-lg p-2" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                     {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                   </select>
                 </div>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                 <textarea required rows={3} className="w-full border rounded-lg p-2" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Images</label>
                 <div className="flex flex-wrap gap-2 mb-2">
                    {formData.images?.map((img, i) => (
                        <div key={i} className="relative w-20 h-20 border rounded overflow-hidden">
                            <img src={img} className="w-full h-full object-cover" />
                            <button type="button" onClick={() => removeImage(i)} className="absolute top-0 right-0 bg-red-500 text-white p-0.5 rounded-bl"><X size={12}/></button>
                        </div>
                    ))}
                    <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 text-gray-400 hover:text-blue-500">
                        <ImageIcon size={24} />
                        <span className="text-[10px]">Upload</span>
                        <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                 </div>
               </div>

               <div className="pt-4 flex gap-4">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                 <button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Product</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
