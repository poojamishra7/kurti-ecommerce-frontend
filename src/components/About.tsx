import React from 'react';
import { Heart, Award, Users, Sparkles, CheckCircle, Scissors, Palette } from 'lucide-react';
type AboutProps = {
  onNavigate: (page: 'collections' ) => void;
};
const About: React.FC<AboutProps> = ({onNavigate}) => {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Craft',
      description: 'Every kurti is crafted with love and attention to detail, ensuring you get the finest quality.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We use only the finest fabrics and materials to create kurtis that last and look beautiful.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We listen, we care, and we deliver excellence.'
    },
    {
      icon: Sparkles,
      title: 'Unique Designs',
      description: 'Each design has that special D&P twist that makes you stand out from the crowd.'
    }
  ];

  // const stats = [
  //   { number: '1000+', label: 'Happy Customers' },
  //   { number: '200+', label: 'Unique Designs' },
  //   { number: '5+', label: 'Years of Excellence' },
  //   { number: '4.9', label: 'Customer Rating' }
  // ];

  const team = [
    {
      name: 'Pooja Mishra',
      role: 'Founder & Creative Director',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'With 15+ years in fashion design, Priya brings traditional craftsmanship into modern designs.'
    },
    {
      name: 'Darpana Mane',
      role: 'Co-Founder & Design Head',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Deepika\'s innovative approach to traditional wear has revolutionized kurti fashion.'
    },
    {
      name: '',
      role: 'Quality Assurance Manager',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Ensuring every piece meets our high standards of quality and craftsmanship.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50 to-rose-50 py-10">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <Heart className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">OUR STORY</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">D&P Twist</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Born from a passion for traditional Indian wear with a contemporary twist, D&P Twist has been creating beautiful kurtis that celebrate the modern Indian woman's style and grace.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20 animate-fade-in-up animation-delay-200">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-[#A83C56]">Journey</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">Founded in 2025 by two passionate designers, Pooja and Darpana, D&P Twist is a fresh new brand with a bold vision—to bring a modern twist to traditional kurti designs.</p>
            <p className="text-lg text-gray-600 leading-relaxed">Though we're just getting started, our dedication to quality, creativity, and customer satisfaction is at the heart of everything we do. D&P Twist is more than a brand—it’s the beginning of a journey to redefine everyday ethnic wear for the modern Indian woman.</p>
            <div className="flex items-center space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-gray-700 font-semibold">Handcrafted with Love</span>
            </div>
            <div className="flex items-center space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-gray-700 font-semibold">Premium Quality Materials</span>
            </div>
            <div className="flex items-center space-x-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-gray-700 font-semibold">Unique Contemporary Designs</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="src/assets/logo.png"
                alt="D&P Twist Story"
                className="w-full h-[500px] object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#A83C56]/20 to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            {/* <div className="absolute -top-6 -right-6 bg-gradient-to-r from-[#A83C56] to-pink-600 text-white px-6 py-3 rounded-full shadow-xl animate-bounce">
              <span className="flex items-center font-bold">
                <Star className="w-5 h-5 mr-2" />
                5+ Years
              </span>
            </div> */}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20 animate-fade-in-up animation-delay-400">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#A83C56]">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at D&P Twist
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 text-center hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-fade-in-up"
                style={{animationDelay: `${(index + 1) * 200}ms`}}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        {/* <div className="bg-gradient-to-r from-[#A83C56] to-pink-600 rounded-3xl p-12 mb-20 text-white animate-fade-in-up animation-delay-600">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl opacity-90">Numbers that tell our story</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{animationDelay: `${(index + 1) * 200}ms`}}>
                <div className="text-5xl font-black mb-2 hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Team Section */}
        <div className="mb-20 animate-fade-in-up animation-delay-800">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-[#A83C56]">Team</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The creative minds behind D&P Twist's beautiful designs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 text-center hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-fade-in-up"
                style={{animationDelay: `${(index + 1) * 200}ms`}}
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto shadow-lg hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-[#A83C56] to-pink-600 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-[#A83C56] font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in-up animation-delay-1000">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-100 max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Scissors className="w-8 h-8 text-[#A83C56] mr-3" />
              <Palette className="w-8 h-8 text-pink-500" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Experience the D&P Twist?
            </h3>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of satisfied customers who have made D&P Twist their go-to destination for beautiful kurtis.
            </p>
            <button className="bg-gradient-to-r from-[#A83C56] to-pink-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#A83C56]/30 transform hover:scale-105 transition-all duration-500" onClick={() => onNavigate('collections')}>
              Explore Our Collection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;