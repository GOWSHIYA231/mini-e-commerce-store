import {
  AlertCircle,
  ArrowLeft,
  Heart,
  RefreshCw,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/products';
import Button from '../components/Button';
import QuantityPicker from '../components/QuantityPicker';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, toINR } from '../utils/formatPrice';

function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 animate-pulse">
      <div>
        <div className="w-full aspect-square bg-slate-200 rounded-2xl mb-4" />
        <div className="flex gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-20 h-20 bg-slate-200 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="h-4 w-28 bg-slate-200 rounded-full" />
        <div className="h-8 w-4/5 bg-slate-200 rounded-full" />
        <div className="h-5 w-36 bg-slate-200 rounded-full" />
        <div className="h-9 w-44 bg-slate-200 rounded-full" />
        <div className="h-24 w-full bg-slate-200 rounded-xl" />
        <div className="h-12 w-full bg-slate-200 rounded-xl mt-4" />
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProduct = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProductById(id);
      setProduct(data);
      const firstImage =
        (Array.isArray(data.images) && data.images[0]) || data.thumbnail || '';
      setSelectedImage(firstImage);
      setQuantity(1);
    } catch (err) {
      setError(err?.message || 'Could not load product details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const images =
    product && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product?.thumbnail
        ? [product.thumbnail]
        : [];

  const wishlisted = product ? isWishlisted(product.id) : false;
  const inrPrice = product ? toINR(product.price) : 0;
  const stock = Number(product?.stock) || 0;
  const outOfStock = stock === 0;
  const lowStock = stock > 0 && stock <= 10;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to products</span>
      </Link>

      {loading && <ProductDetailSkeleton />}

      {!loading && error && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">
            Unable to load product
          </h2>
          <p className="text-sm text-slate-500 mb-5">{error}</p>
          <Button onClick={loadProduct}>
            <RefreshCw className="w-4 h-4" />
            <span>Try again</span>
          </Button>
        </div>
      )}

      {!loading && !error && product && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <div className="w-full aspect-square rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center mb-4">
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-contain p-6"
                />
              )}
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((imgUrl, idx) => {
                  const isActive = imgUrl === selectedImage;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      aria-label={`View image ${idx + 1}`}
                      className={`w-20 h-20 rounded-xl bg-slate-100 border-2 overflow-hidden shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'border-slate-900 shadow-xs'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain p-1.5"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                {product.brand && (
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                    {product.brand}
                  </span>
                )}
                {product.category && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {product.category.replace(/-/g, ' ')}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                  wishlisted
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 mb-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{Number(product.rating || 0).toFixed(1)}</span>
              </div>

              {outOfStock ? (
                <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">
                  Out of stock
                </span>
              ) : lowStock ? (
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold">
                  Only {stock} left
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  In stock
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-slate-900">
                {formatPrice(inrPrice)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mt-auto pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
              {!outOfStock && (
                <QuantityPicker
                  value={quantity}
                  min={1}
                  max={stock}
                  onChange={setQuantity}
                />
              )}

              <Button
                size="lg"
                disabled={outOfStock}
                onClick={() => addToCart(product, quantity)}
                className="flex-1 min-w-[180px]"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{outOfStock ? 'Out of stock' : 'Add to cart'}</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
