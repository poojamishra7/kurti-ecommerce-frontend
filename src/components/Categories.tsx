import React from 'react';

const categories = [
  {
    name: 'Casual Kurtis',
    image: 'src/assets/Casual/pic2.jpg',
    count: '120+ Styles'
  },
  {
    name: 'Party Wear',
    image: 'src/assets/Casual/pic1.webp',
    count: '85+ Styles'
  },
  {
    name: 'Work Wear',
    image: 'src/assets/Casual/pic2.jpg',
    count: '95+ Styles'
  },
  {
    name: 'Festive Collection',
    image: 'src/assets/Fancy/pic1.webp',
    count: '70+ Styles'
  }
];

const Categories: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Shop by <span className="text-[#A83C56]">Category</span>
          </h2>
          <p className="text-base lg:text-lg text-gray-600">
            Find the perfect kurti for every occasion and style preference
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group cursor-pointer bg-white rounded-xl lg:rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105"
            >
              <div className="relative h-32 sm:h-40 lg:h-48 overflow-hidden rounded-t-xl lg:rounded-t-2xl">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-contain group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/60 transition-all duration-300"></div>
                
                {/* Floating icon */}
                <div className="absolute top-2 lg:top-4 right-2 lg:right-4 w-6 h-6 lg:w-10 lg:h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                  <span className="text-white text-sm lg:text-lg">✨</span>
                </div>
              </div>
              
              <div className="p-3 lg:p-6 text-center">
                <h3 className="text-sm sm:text-base lg:text-xl font-semibold text-gray-900 mb-1 lg:mb-2 group-hover:text-[#A83C56] transition-colors duration-300">{category.name}</h3>
                <p className="text-xs sm:text-sm lg:text-base text-[#A83C56] font-medium group-hover:scale-110 transition-transform duration-300">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;