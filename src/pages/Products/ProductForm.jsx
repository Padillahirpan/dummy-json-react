import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { useProductStore } from '../../store/productStore';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ArrowLeft } from 'lucide-react';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { selectedProduct, loading, setLoading } = useProductStore();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    brand: '',
    stock: '',
    thumbnail: '',
    discountPercentage: '',
    rating: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          const response = await productAPI.getById(id);
          const product = response.data;
          setFormData({
            title: product.title || '',
            description: product.description || '',
            price: product.price?.toString() || '',
            category: product.category || '',
            brand: product.brand || '',
            stock: product.stock?.toString() || '',
            thumbnail: product.thumbnail || '',
            discountPercentage: product.discountPercentage?.toString() || '',
            rating: product.rating?.toString() || '',
          });
        } catch (error) {
          setSubmitError('Failed to fetch product details');
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id, isEdit]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Stock must be a non-negative number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        brand: formData.brand,
        stock: parseInt(formData.stock),
        thumbnail: formData.thumbnail || 'https://picsum.photos/seed/product/300/300',
        discountPercentage: formData.discountPercentage ? parseFloat(formData.discountPercentage) : 0,
        rating: formData.rating ? parseFloat(formData.rating) : 0,
      };

      if (isEdit) {
        await productAPI.update(id, payload);
      } else {
        await productAPI.create(payload);
      }

      navigate('/products');
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
        `Failed to ${isEdit ? 'update' : 'create'} product`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/products')}
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          Back
        </Button>
        <h1 className="text-2xl font-semibold text-grey-900">
          {isEdit ? 'Edit Product' : 'Add New Product'}
        </h1>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {submitError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Product Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                placeholder="Enter product title"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-grey-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-3 py-2 text-sm bg-white border border-grey-300 rounded-md focus:outline-none focus:ring-2 focus:ring-grey-200 focus:border-grey-500 placeholder:text-grey-400"
                placeholder="Enter product description"
              />
            </div>

            <Input
              label="Price ($)"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              error={errors.price}
              placeholder="0.00"
              required
            />

            <Input
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              error={errors.category}
              placeholder="e.g., Electronics, Clothing"
              required
            />

            <Input
              label="Brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="e.g., Apple, Nike"
            />

            <Input
              label="Stock Quantity"
              name="stock"
              type="number"
              min="0"
              value={formData.stock}
              onChange={handleChange}
              error={errors.stock}
              placeholder="0"
              required
            />

            <Input
              label="Thumbnail URL"
              name="thumbnail"
              type="url"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />

            <Input
              label="Discount Percentage"
              name="discountPercentage"
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={formData.discountPercentage}
              onChange={handleChange}
              placeholder="0"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-grey-200">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/products')}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoadingSpinner size="sm" />
                  Saving...
                </>
              ) : (
                isEdit ? 'Update Product' : 'Create Product'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ProductForm;
