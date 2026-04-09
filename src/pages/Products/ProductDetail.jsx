import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';
import { useProductStore } from '../../store/productStore';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Package,
  DollarSign,
  Layers,
  Star,
} from 'lucide-react';
import Modal from '../../components/ui/Modal';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { selectedProduct, setSelectedProduct, loading, error, setLoading, setError, deleteProduct } = useProductStore();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await productAPI.getById(id);
        setSelectedProduct(response.data);
      } catch (error) {
        setError(error.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await productAPI.delete(id);
      deleteProduct(parseInt(id));
      navigate('/products');
    } catch (error) {
      setError('Failed to delete product');
      setIsDeleting(false);
      setDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-red-600">{error || 'Product not found'}</p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => navigate('/products')}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            Back to Products
          </Button>
        </div>
      </Card>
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
        <h1 className="text-2xl font-semibold text-grey-900 flex-1">
          Product Details
        </h1>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => navigate(`/products/${id}/edit`)}
          >
            <Edit className="w-4 h-4" strokeWidth={2} />
            Edit
          </Button>
          <Button
            variant="danger"
            onClick={() => setDeleteModal(true)}
          >
            <Trash2 className="w-4 h-4" strokeWidth={2} />
            Delete
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <Card>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-grey-100 rounded-lg overflow-hidden">
              <img
                src={selectedProduct.thumbnail || selectedProduct.images?.[0]}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            {selectedProduct.images && selectedProduct.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {selectedProduct.images.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square bg-grey-100 rounded overflow-hidden"
                  >
                    <img
                      src={image}
                      alt={`${selectedProduct.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="text-sm font-medium text-grey-700 bg-grey-100 px-3 py-1 rounded">
                {selectedProduct.category}
              </span>
              <h2 className="text-2xl font-semibold text-grey-900 mt-3">
                {selectedProduct.title}
              </h2>
              <p className="text-grey-600 mt-2">
                {selectedProduct.description}
              </p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-grey-900">
                ${selectedProduct.price}
              </span>
              {selectedProduct.discountPercentage && (
                <span className="text-lg text-grey-500 line-through">
                  ${(selectedProduct.price * (1 + selectedProduct.discountPercentage / 100)).toFixed(2)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-grey-50 rounded-lg">
                <Package className="w-5 h-5 text-grey-600" strokeWidth={2} />
                <div>
                  <p className="text-xs text-grey-600">Stock</p>
                  <p className="text-lg font-semibold text-grey-900">
                    {selectedProduct.stock} units
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-grey-50 rounded-lg">
                <Star className="w-5 h-5 text-yellow-500" fill="currentColor" strokeWidth={0} />
                <div>
                  <p className="text-xs text-grey-600">Rating</p>
                  <p className="text-lg font-semibold text-grey-900">
                    {selectedProduct.rating} / 5
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-grey-50 rounded-lg">
                <Layers className="w-5 h-5 text-grey-600" strokeWidth={2} />
                <div>
                  <p className="text-xs text-grey-600">Brand</p>
                  <p className="text-lg font-semibold text-grey-900">
                    {selectedProduct.brand || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-grey-50 rounded-lg">
                <DollarSign className="w-5 h-5 text-grey-600" strokeWidth={2} />
                <div>
                  <p className="text-xs text-grey-600">Discount</p>
                  <p className="text-lg font-semibold text-grey-900">
                    {selectedProduct.discountPercentage || 0}%
                  </p>
                </div>
              </div>
            </div>

            {selectedProduct.tags && selectedProduct.tags.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-grey-700 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-grey-100 text-grey-700 text-sm rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Delete Product"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-grey-700">
            Are you sure you want to delete <strong>{selectedProduct.title}</strong>?
            This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setDeleteModal(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductDetail;
