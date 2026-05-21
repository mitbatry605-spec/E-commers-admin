import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { productsAPI } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Colors and Sizes state
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [colorInput, setColorInput] = useState('');
  const [sizeInput, setSizeInput] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: 'Clothes',
    color: '',
    material: 'Plastic',
    size: '',
    stock: '',
    image: '',
  });

  const colorMap = {
    'Black': '#1a1a1a', 'White': '#ffffff', 'Red': '#f44336',
    'Blue': '#2196F3', 'Green': '#4CAF50', 'Gold': '#FFD700',
    'Silver': '#C0C0C0', 'Gray': '#808080', 'Brown': '#8B4513',
    'Pink': '#ff69b4', 'Purple': '#9c27b0', 'Yellow': '#ffeb3b',
    'Orange': '#ff9800', 'Navy': '#000080'
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // Color management
  const handleAddColor = () => {
    if (colorInput && !selectedColors.includes(colorInput)) {
      setSelectedColors([...selectedColors, colorInput]);
      setColorInput('');
    }
  };

  const handleRemoveColor = (color) => {
    setSelectedColors(selectedColors.filter(c => c !== color));
  };

  // Size management
  const handleAddSize = () => {
    if (sizeInput && !selectedSizes.includes(sizeInput)) {
      setSelectedSizes([...selectedSizes, sizeInput]);
      setSizeInput('');
    }
  };

  const handleRemoveSize = (size) => {
    setSelectedSizes(selectedSizes.filter(s => s !== size));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      color: selectedColors.join(','),
      size: selectedSizes.join(','),
    };
    
    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct.id, productData);
        toast.success('Product updated successfully');
      } else {
        await productsAPI.create(productData);
        toast.success('Product created successfully');
      }
      fetchProducts();
      setShowModal(false);
      resetForm();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(id);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      description: '',
      category: 'Clothes',
      color: '',
      material: 'Plastic',
      size: '',
      stock: '',
      image: '',
    });
    setSelectedColors([]);
    setSelectedSizes([]);
    setColorInput('');
    setSizeInput('');
    setEditingProduct(null);
  };

  const editProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      price: product.price || '',
      description: product.description || '',
      category: product.category || 'Clothes',
      color: product.color || '',
      material: product.material || 'Plastic',
      size: product.size || '',
      stock: product.stock || '',
      image: product.image || '',
    });
    // Parse colors and sizes from string
    if (product.color) {
      setSelectedColors(product.color.split(','));
    }
    if (product.size) {
      setSelectedSizes(product.size.split(','));
    }
    setShowModal(true);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading products...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-[#004d2c] text-white px-4 py-2 rounded-lg hover:bg-green-900"
        >
          <i className="fas fa-plus mr-2"></i> Add Product
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-sm">${product.price}</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4 text-sm">{product.category}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => editProduct(product)} className="text-blue-600 hover:text-blue-800 mr-3">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800">
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Modal - Updated design like image 2 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Row 1: Name & Price */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Product Name</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    placeholder="Enter product name"
                    required 
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    value={formData.price} 
                    onChange={(e) => setFormData({...formData, price: e.target.value})} 
                    placeholder="0.00"
                    required 
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {/* Row 2: Stock & Category */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Stock</label>
                  <input 
                    type="number" 
                    value={formData.stock} 
                    onChange={(e) => setFormData({...formData, stock: e.target.value})} 
                    placeholder="Quantity"
                    required 
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select 
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  >
                    <option value="Clothes">Clothes</option>
                    <option value="shoes">Shoes</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Audio">Audio</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium mb-1">Image URL</label>
                <input 
                  type="text" 
                  value={formData.image} 
                  onChange={(e) => setFormData({...formData, image: e.target.value})} 
                  placeholder="https://images.unsplash.com/..."
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  rows="3" 
                  placeholder="Product description..."
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Row: Material */}
              <div>
                <label className="block text-sm font-medium mb-1">Material</label>
                <select 
                  value={formData.material} 
                  onChange={(e) => setFormData({...formData, material: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                >
                  <option>Plastic</option>
                  <option>Metal</option>
                  <option>Cotton</option>
                  <option>Leather</option>
                  <option>Silicone</option>
                  <option>Aluminum</option>
                </select>
              </div>

              {/* Colors Section */}
              <div>
                <label className="block text-sm font-medium mb-1">Colors (can add multiple colors)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={colorInput}
                    onChange={(e) => setColorInput(e.target.value)}
                    placeholder="e.g., Black, White, Red, Blue"
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddColor}
                    className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800"
                  >
                    + Add Color
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedColors.map(color => (
                    <span key={color} className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 rounded-full text-sm">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colorMap[color] || '#ccc' }}></span>
                      {color}
                      <button type="button" onClick={() => handleRemoveColor(color)} className="ml-1 text-red-500 hover:text-red-700">×</button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Sizes Section */}
              <div>
                <label className="block text-sm font-medium mb-1">Sizes (can add multiple sizes)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={sizeInput}
                    onChange={(e) => setSizeInput(e.target.value)}
                    placeholder="e.g., S, M, L, XL or 7,8,9,10"
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:border-green-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddSize}
                    className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800"
                  >
                    + Add Size
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedSizes.map(size => (
                    <span key={size} className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 rounded-full text-sm">
                      {size}
                      <button type="button" onClick={() => handleRemoveSize(size)} className="ml-1 text-red-500 hover:text-red-700">×</button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)} 
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-[#004d2c] text-white rounded-lg hover:bg-green-900"
                >
                  {editingProduct ? 'Update Product' : '+ Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;