import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddProduct() {
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const categories = [
    "Electronics",
    "Clothing",
    "Home & Garden",
    "Sports & Outdoors",
    "Books",
    "Toys & Games",
    "Health & Beauty",
    "Food & Beverages",
    "Automotive",
    "Other"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Get seller ID from localStorage
    const sellerId = localStorage.getItem('id');
    
    if (!sellerId) {
      alert("You must be logged in as a seller to add products");
      setIsLoading(false);
      return;
    }

    // Validate all required fields
    if (!formData.productName || !formData.description || !formData.price || 
        !formData.category || !formData.stockQuantity) {
      alert("All fields are required");
      setIsLoading(false);
      return;
    }

    // Create FormData for file upload (matching backend req.file)
    const productData = new FormData();
    productData.append('productName', formData.productName);
    productData.append('description', formData.description);
    productData.append('price', formData.price);
    productData.append('category', formData.category);
    productData.append('stockQuantity', formData.stockQuantity);
    productData.append('sellerId', sellerId);
    
    // Append image if selected (this will be received as req.file in backend)
    if (image) {
      productData.append('image', image);
    }

    axios.post('https://online-marketplace-yqlm.onrender.com/api/addProduct', productData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then(res => {
        alert(res.data.message || "Product added successfully!");
        // Reset form
        setFormData({
          productName: "",
          description: "",
          price: "",
          category: "",
          stockQuantity: "",
        });
        setImage(null);
        setImagePreview(null);
        // Navigate to products page or seller dashboard
        navigate('/products');
      })
      .catch(err => {
        console.log(err);
        alert(err.response?.data?.message || "Failed to add product. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Add New Product
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Fill in the details below to list your product
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gray-800 rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Product Name */}
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-gray-100">
                Product Name <span className="text-red-500">*</span>
              </label>
              <div className="mt-2">
                <input
                  id="productName"
                  name="productName"
                  type="text"
                  placeholder="Enter product name"
                  value={formData.productName}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-100">
                Description <span className="text-red-500">*</span>
              </label>
              <div className="mt-2">
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Describe your product in detail"
                  value={formData.description}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Price and Stock Quantity */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-100">
                  Price ($) <span className="text-red-500">*</span>
                </label>
                <div className="mt-2">
                  <input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={handleChange}
                    disabled={isLoading}
                    required
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-100">
                  Stock Quantity <span className="text-red-500">*</span>
                </label>
                <div className="mt-2">
                  <input
                    id="stockQuantity"
                    name="stockQuantity"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.stockQuantity}
                    onChange={handleChange}
                    disabled={isLoading}
                    required
                    className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 disabled:opacity-50"
                  />
                </div>
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-100">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="mt-2">
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                  className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 disabled:opacity-50"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image Upload - matches req.file in backend */}
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-100">
                Product Image
              </label>
              <div className="mt-2">
                <input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  disabled={isLoading}
                  className="block w-full text-sm text-gray-400
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-indigo-500 file:text-white
                    hover:file:bg-indigo-400
                    file:cursor-pointer
                    disabled:opacity-50"
                />
              </div>
              
              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-sm text-gray-400 mb-2">Preview:</p>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-48 w-full object-cover rounded-lg border-2 border-white/10"
                  />
                </div>
              )}
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 justify-center rounded-md bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Adding Product...' : 'Add Product'}
              </button>
              
              <button
                type="button"
                onClick={() => navigate(-1)}
                disabled={isLoading}
                className="flex-1 justify-center rounded-md bg-gray-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-indigo-900/20 border border-indigo-500/20 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-indigo-300">
                Make sure to provide accurate product information. All fields marked with <span className="text-red-500">*</span> are required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;