// sections/Categories.jsx
import React from 'react';
import { Smartphone, Shirt, Home, Sparkles, GamepadIcon as Gamepad, BookOpen, ArrowRight } from 'lucide-react';

const Featured = () => {
  const categories = [
    {
      icon: <Smartphone className="h-10 w-10" />,
      title: "Electronics",
      items: "1,200+ Products",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Shirt className="h-10 w-10" />,
      title: "Fashion",
      items: "2,500+ Products",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: <Home className="h-10 w-10" />,
      title: "Home & Living",
      items: "800+ Products",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Sparkles className="h-10 w-10" />,
      title: "Beauty",
      items: "600+ Products",
      color: "from-purple-500 to-violet-600"
    },
    {
      icon: <Gamepad className="h-10 w-10" />,
      title: "Gaming",
      items: "400+ Products",
      color: "from-red-500 to-orange-600"
    },
    {
      icon: <BookOpen className="h-10 w-10" />,
      title: "Books",
      items: "10,000+ Products",
      color: "from-yellow-500 to-amber-600"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover products from our most popular categories
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <a 
              key={index} 
              href={`/category/${category.title.toLowerCase()}`}
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200"
            >
              <div className="flex items-center space-x-4">
                <div className={`bg-gradient-to-br ${category.color} p-3 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {category.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 ">
                    {category.title}
                  </h3>
                  <p className="text-gray-600">{category.items}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-6 w-6" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;