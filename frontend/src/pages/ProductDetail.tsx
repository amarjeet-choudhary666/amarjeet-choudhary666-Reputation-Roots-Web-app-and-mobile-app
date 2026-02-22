import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import type { Product } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Failed to fetch product', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!product) return;

    try {
      if (product.isFavorite) {
        await api.delete(`/products/favorites/${product.id}`);
        showToast('Removed from favorites', 'success');
      } else {
        await api.post('/products/favorites', { productId: product.id });
        showToast('Added to favorites', 'success');
      }
      setProduct({ ...product, isFavorite: !product.isFavorite });
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Failed to update favorites', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <Link
            to="/products"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/products" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Marketplace</span>
            </Link>
            <button
              onClick={() => navigate('/products')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-medium">Back</span>
            </button>
          </div>
        </div>
      </header>

      {/* Product Detail */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image */}
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
                
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <div className="mb-8">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                    Description
                  </h2>
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>

                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                    Product Details
                  </h2>
                  <dl className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <dt className="text-gray-600">Product ID</dt>
                      <dd className="text-gray-900 font-medium">{product.id.slice(0, 8)}...</dd>
                    </div>
                    <div className="flex justify-between text-sm">
                      <dt className="text-gray-600">Added</dt>
                      <dd className="text-gray-900 font-medium">
                        {new Date(product.createdAt).toLocaleDateString()}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={toggleFavorite}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                    product.isFavorite
                      ? 'bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100'
                      : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className={`w-6 h-6 ${product.isFavorite ? 'fill-current' : ''}`}
                      fill={product.isFavorite ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    {product.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                  </span>
                </button>
                
                <button
                  onClick={() => navigate('/products')}
                  className="w-full py-4 border-2 border-gray-300 rounded-xl font-semibold text-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
