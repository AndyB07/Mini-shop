import React, { useState } from 'react';
import { getProductImage, getProductCategory } from '../utils/productImages';

const ProductCard = ({ product, onAddToCart }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const productImageUrl = getProductImage(product.name);
  const productCategory = getProductCategory(product.name);

  const handleAddToCart = async () => {
    if (product.stock === 0) return;
    
    setIsAdding(true);
    await onAddToCart(product);
    setTimeout(() => setIsAdding(false), 800);
  };

  return (
    <div className="card group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
      {/* Product Header */}
      <div className="relative overflow-hidden rounded-t-2xl h-32 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-secondary-900/70 flex items-center justify-center">
            <span className="bg-danger-500 text-white px-4 py-2 rounded-full font-semibold">
              Out of Stock
            </span>
          </div>
        )}
        {product.stock > 0 && product.stock <= 5 && (
          <div className="absolute top-3 right-3">
            <span className="bg-warning-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Only {product.stock} left!
            </span>
          </div>
        )}
        <div className="relative w-full h-full">
          {/* Image Loading State */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
              <div className="animate-pulse">
                <div className="w-12 h-12 bg-primary-200 rounded-full"></div>
              </div>
            </div>
          )}
          
          {/* Image Error State */}
          {imageError && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 flex flex-col items-center justify-center">
              <div className="text-4xl mb-2">📦</div>
              <div className="text-xs text-secondary-500 font-medium uppercase tracking-wide">
                {productCategory}
              </div>
            </div>
          )}
          
          {/* Product Image */}
          <img
            src={productImageUrl}
            alt={product.name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
          
          {/* Category Badge */}
          {imageLoaded && !imageError && (
            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
              <span className="text-xs text-secondary-700 font-medium">
                {productCategory}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-secondary-800 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors duration-200">
          {product.name}
        </h3>
        
        <p className="text-secondary-600 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <span className="text-2xl font-bold gradient-text">
              RWF {product.price}
            </span>
          </div>
          <div className="text-right">
            {product.stock > 0 ? (
              <span className={`text-sm font-medium ${
                product.stock <= 5 ? 'text-warning-600' : 'text-success-600'
              }`}>
                {product.stock} in stock
              </span>
            ) : (
              <span className="text-sm font-medium text-danger-600">
                Out of stock
              </span>
            )}
          </div>
        </div>

        <button 
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isAdding}
          className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 transform ${
            product.stock === 0 
              ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed' 
              : isAdding
              ? 'bg-gradient-to-r from-success-500 to-success-600 text-white scale-95'
              : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-colored-primary hover:scale-105 active:scale-95'
          }`}
        >
          {isAdding ? (
            <span className="flex items-center justify-center">
              <svg className="animate-checkmark w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Added to Cart!
            </span>
          ) : product.stock === 0 ? (
            'Out of Stock'
          ) : (
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Add to Cart
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
