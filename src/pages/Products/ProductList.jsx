import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { productAPI } from "../../services/api";
import { useProductStore } from "../../store/productStore";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SearchInput from "../../components/ui/Search";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Package,
} from "lucide-react";
import Modal from "../../components/ui/Modal";

const ProductList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    product: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    products,
    loading,
    error,
    setProducts,
    setLoading,
    setError,
    deleteProduct,
  } = useProductStore();

  const limit = 12;
  const totalPages = Math.ceil(total / limit);

  const fetchProducts = async (searchQuery = "", pageNum = 0) => {
    setLoading(true);
    setError(null);

    try {
      const response = searchQuery
        ? await productAPI.search(searchQuery, pageNum * limit, limit)
        : await productAPI.getAll(pageNum * limit, limit);

      setProducts(response.data.products);
      setTotal(response.data.total);
    } catch (error) {
      setError(error.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(search, page);
  }, [page]);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      setPage(0);
      fetchProducts(search, 0);
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [search]);

  const handleDelete = async () => {
    if (!deleteModal.product) return;

    setIsDeleting(true);
    try {
      await productAPI.delete(deleteModal.product.id);
      deleteProduct(deleteModal.product.id);
      setDeleteModal({ isOpen: false, product: null });

      {
        /* Ini akan memuat ulang produk setelah penghapusan
       untuk case ini dcomment supaya item bisa terlihat
       untuk real case bisa dihapus
       */
      }
      // fetchProducts(search, page);
    } catch (error) {
      setError("Failed to delete product");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-grey-900">Products</h1>
          <p className="text-sm text-grey-600 mt-1">
            Manage your inventory • {total} total products
          </p>
        </div>
        <Button onClick={() => navigate("/products/new")}>
          <Plus className="w-4 h-4" strokeWidth={2} />
          Add Product
        </Button>
      </div>

      {/* Search */}
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search products..."
        className="max-w-md"
      />

      {/* Error */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Products Grid */}
      {products.length === 0 && !loading ? (
        <Card variant="flat" className="py-16">
          <div className="text-center">
            <Package
              className="w-12 h-12 text-grey-400 mx-auto mb-4"
              strokeWidth={1.5}
            />
            <h3 className="text-lg font-medium text-grey-900 mb-2">
              {search ? "No products found" : "No products yet"}
            </h3>
            <p className="text-sm text-grey-600 mb-6 max-w-sm mx-auto">
              {search
                ? "Try a different search term"
                : "Get started by adding your first product"}
            </p>
            {!search && (
              <Button onClick={() => navigate("/products/new")}>
                <Plus className="w-4 h-4" strokeWidth={2} />
                Add Your First Product
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden group">
                {/* Image */}
                <div className="aspect-video bg-grey-100 overflow-hidden relative">
                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-xs font-medium text-grey-700 shadow-sm">
                    {product.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-medium text-grey-900 truncate group-hover:text-grey-700 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-sm text-grey-600 line-clamp-2 mt-1 mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-grey-900">
                      ${product.price}
                    </span>
                    <span className="text-xs text-grey-600 bg-grey-100 px-2 py-1 rounded">
                      {product.stock} in stock
                    </span>
                  </div>
                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      <Eye className="w-4 h-4" strokeWidth={2} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/products/${product.id}/edit`)}
                    >
                      <Edit className="w-4 h-4" strokeWidth={2} />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="px-3"
                      onClick={() => setDeleteModal({ isOpen: true, product })}
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={2} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="ghost"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0 || loading}
                className="px-3"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={2} />
                Previous
              </Button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i;
                  } else if (page <= 2) {
                    pageNum = i;
                  } else if (page >= totalPages - 3) {
                    pageNum = totalPages - 5 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      disabled={loading}
                      className={`
                        w-9 h-9 rounded-md text-sm font-medium transition-colors
                        ${
                          page === pageNum
                            ? "bg-grey-900 text-white"
                            : "bg-white text-grey-700 border border-grey-300 hover:bg-grey-50"
                        }
                        disabled:opacity-50 disabled:cursor-not-allowed
                      `}
                    >
                      {pageNum + 1}
                    </button>
                  );
                })}
              </div>

              <Button
                variant="ghost"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1 || loading}
                className="px-3"
              >
                Next
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              </Button>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, product: null })}
        title="Delete Product"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-grey-700">
            Are you sure you want to delete{" "}
            <strong>{deleteModal.product?.title}</strong>? This action cannot be
            undone.
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setDeleteModal({ isOpen: false, product: null })}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductList;
