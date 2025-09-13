import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    comment: 'Absolutely love the quality and designs! The kurti I ordered exceeded my expectations. Perfect fit and beautiful embroidery.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 2,
    name: 'Anjali Gupta',
    location: 'Delhi',
    rating: 5,
    comment: 'Amazing collection and fast delivery. The fabric quality is premium and the colors are vibrant. Highly recommended!',
    image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 3,
    name: 'Sneha Patel',
    location: 'Bangalore',
    rating: 5,
    comment: 'Great customer service and beautiful kurtis. I\'ve ordered multiple times and each piece has been perfect.',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
            What Our <span className="text-[#A83C56]">Customers</span> Say
          </h2>
          <p className="text-base lg:text-lg text-gray-600 animate-fade-in-up animation-delay-200">
            Real reviews from happy customers across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
              style={{animationDelay: `${(index + 1) * 200}ms`}}
            >
              <div className="flex items-center mb-4">
                <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-[#A83C56] mr-3 animate-pulse" />
                <div className="flex items-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 lg:w-4 lg:h-4 text-yellow-400 fill-current hover:scale-125 transition-transform duration-300" />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
                "{testimonial.comment}"
              </p>
              
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4 hover:scale-110 transition-transform duration-300"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 hover:text-[#A83C56] transition-colors duration-300 text-sm lg:text-base">{testimonial.name}</h4>
                  <p className="text-xs lg:text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;