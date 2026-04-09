import { create } from 'zustand';

export const useProductStore = create((set) => ({
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  searchQuery: '',
  setProducts: (products) => set({ products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  addProduct: (product) => set((state) => ({
    products: [product, ...state.products]
  })),
  updateProduct: (id, updatedProduct) => set((state) => ({
    products: state.products.map((p) => p.id === id ? { ...p, ...updatedProduct } : p),
    selectedProduct: state.selectedProduct?.id === id
      ? { ...state.selectedProduct, ...updatedProduct }
      : state.selectedProduct
  })),
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id),
    selectedProduct: state.selectedProduct?.id === id ? null : state.selectedProduct
  })),
}));
