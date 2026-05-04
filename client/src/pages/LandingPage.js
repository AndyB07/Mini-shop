import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LandingNavbar from '../components/LandingNavbar';

const LandingPage = () => {
  const navigate = useNavigate();
  
  const handleViewProducts = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/shop');
    } else {
      navigate('/login');
    }
  };
  
  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      description: 'High-quality sound with active noise cancellation and 30-hour battery life.',
      price: 45000,
      stock: 8
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      description: 'Track your fitness, receive notifications, and stay connected on the go.',
      price: 120000,
      stock: 3
    },
    {
      id: 3,
      name: 'Ergonomic Laptop Stand',
      description: 'Adjustable aluminum stand for better posture and laptop cooling.',
      price: 25000,
      stock: 15
    },
    {
      id: 4,
      name: 'Professional Camera DSLR',
      description: 'Capture stunning photos with 24MP sensor and 4K video recording.',
      price: 450000,
      stock: 5
    },
    {
      id: 5,
      name: 'Wireless Bluetooth Speaker',
      description: 'Portable speaker with powerful bass and 12-hour battery life.',
      price: 35000,
      stock: 12
    },
    {
      id: 6,
      name: 'Smart Phone Latest Model',
      description: 'Flagship smartphone with advanced camera and lightning-fast processor.',
      price: 280000,
      stock: 7
    }
  ];

  const features = [
    {
      icon: '🚚',
      title: 'Free Delivery',
      description: 'Free shipping on orders above RWF 50,000'
    },
    {
      icon: '🔒',
      title: 'Secure Payment',
      description: '100% secure payment processing'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Shop seamlessly from any device'
    },
    {
      icon: '⭐',
      title: 'Quality Products',
      description: 'Curated selection of premium items'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Regular Customer',
      content: 'Amazing shopping experience! Fast delivery and great customer service.',
      rating: 5
    },
    {
      name: 'John K.',
      role: 'Tech Enthusiast',
      content: 'Best prices in town and authentic products. Highly recommended!',
      rating: 5
    },
    {
      name: 'Grace U.',
      role: 'Fashion Lover',
      content: 'Love the variety and quality. Always find what I\'m looking for.',
      rating: 5
    }
  ];

  const handleAddToCart = async (product) => {
    // This would integrate with the cart functionality
    console.log('Adding to cart:', product.name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      {/* Navigation Bar */}
      <LandingNavbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-6 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Welcome to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-200 to-white">
                Mini Shop
              </span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Discover amazing products at unbeatable prices. Shop with confidence and enjoy a seamless shopping experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register"
                className="px-8 py-4 bg-white text-primary-600 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Get Started
              </Link>
              <Link 
                to="/shop"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-200"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-300 rounded-full opacity-20 animate-pulse delay-75"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-300 rounded-full opacity-20 animate-pulse delay-150"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-800 mb-4">
              Why Choose Mini Shop?
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              We're committed to providing you with the best shopping experience possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center text-3xl group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-800 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Check out our hand-picked selection of popular items.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
          
          <div className="text-center">
            <button 
              onClick={handleViewProducts}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-semibold text-lg hover:shadow-colored-primary hover:scale-105 transition-all duration-200"
            >
              View All Products
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Mini Shop.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-warning-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-secondary-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center font-semibold text-primary-600 mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800">{testimonial.name}</h4>
                    <p className="text-sm text-secondary-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Join our community of happy shoppers and discover amazing products today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register"
              className="px-8 py-4 bg-white text-primary-600 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Create Account
            </Link>
            <Link 
              to="/login"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-secondary-900 text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 gradient-text">Mini Shop</h3>
              <p className="text-secondary-400">
                Your trusted online shopping destination for quality products.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-secondary-400">
                <li><Link to="/shop" className="hover:text-white transition-colors">Shop</Link></li>
                <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
                <li><Link to="/orders" className="hover:text-white transition-colors">Orders</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Account</h4>
              <ul className="space-y-2 text-secondary-400">
                <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-secondary-400">
                Email: support@minishop.rw<br />
                Phone: +250 788 123 456
              </p>
            </div>
          </div>
          <div className="border-t border-secondary-800 mt-8 pt-8 text-center text-secondary-400">
            <p>&copy; 2024 Mini Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
