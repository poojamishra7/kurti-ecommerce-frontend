import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Sparkles } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer: "We offer free shipping on orders above ₹999. Standard delivery takes 3-5 business days within India. Express delivery (1-2 days) is available for major cities at an additional cost."
        },
        {
          question: "Do you ship internationally?",
          answer: "Currently, we only ship within India. We're working on expanding our international shipping options and will update our customers soon."
        },
        {
          question: "Can I track my order?",
          answer: "Yes! Once your order is shipped, you'll receive a tracking number via SMS and email. You can track your package in real-time using our tracking system."
        },
        {
          question: "What if my order is damaged during shipping?",
          answer: "We take great care in packaging, but if your order arrives damaged, please contact us within 24 hours with photos. We'll arrange for a replacement or full refund immediately."
        }
      ]
    },
    {
      category: "Products & Sizing",
      questions: [
        {
          question: "How do I choose the right size?",
          answer: "We provide a detailed size chart for each product. Measure your bust, waist, and hip, then compare with our size guide. If you're between sizes, we recommend going one size up for a comfortable fit."
        },
        {
          question: "What fabrics do you use?",
          answer: "We use premium quality fabrics including cotton, rayon, silk blends, and georgette. Each product page lists the specific fabric composition and care instructions."
        },
        {
          question: "Are the colors accurate in photos?",
          answer: "We strive for color accuracy, but slight variations may occur due to screen settings and lighting. If you're not satisfied with the color, our return policy covers this."
        },
        {
          question: "Do you offer custom sizing?",
          answer: "Yes! We offer custom sizing for an additional fee. Please contact us with your measurements, and we'll create a perfectly fitted kurti just for you."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day return policy. Items must be unworn, unwashed, and in original condition with tags attached. Return shipping is free for defective items."
        },
        {
          question: "How do I initiate a return?",
          answer: "Contact our customer service team or use our online return form. We'll provide you with a return label and instructions. Refunds are processed within 5-7 business days after we receive the item."
        },
        {
          question: "Can I exchange for a different size?",
          answer: "Absolutely! Size exchanges are free within 30 days. We'll send you the new size and arrange pickup of the original item at the same time."
        },
        {
          question: "Do you offer store credit?",
          answer: "Yes, we offer store credit as an alternative to refunds. Store credit never expires and can be used for any future purchases, including sale items."
        }
      ]
    },
    {
      category: "Payment & Security",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit/debit cards, UPI, net banking, and digital wallets. We also offer Cash on Delivery (COD) for orders within India."
        },
        {
          question: "Is my payment information secure?",
          answer: "Yes, we use industry-standard SSL encryption and secure payment gateways. We never store your payment information on our servers."
        },
        {
          question: "Can I pay in installments?",
          answer: "Yes, we partner with leading BNPL (Buy Now, Pay Later) services. You can split your payment into 3-6 easy installments at checkout."
        },
        {
          question: "What if my payment fails?",
          answer: "If your payment fails, please try again or use an alternative payment method. If the issue persists, contact your bank or our customer service team for assistance."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-50 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#A83C56]/10 via-pink-100 to-[#A83C56]/10 rounded-full border border-[#A83C56]/20 mb-6">
            <HelpCircle className="w-5 h-5 text-[#A83C56] mr-3 animate-pulse" />
            <span className="text-sm font-semibold text-[#A83C56] tracking-wide">HELP CENTER</span>
            <Sparkles className="w-4 h-4 text-[#A83C56] ml-3 animate-spin" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A83C56] via-pink-500 to-[#A83C56] animate-gradient">Questions</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about D&P Twist kurtis, orders, shipping, and more. Can't find what you're looking for? Contact our support team!
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="animate-fade-in-up" style={{animationDelay: `${categoryIndex * 200}ms`}}>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-[#A83C56] to-pink-600 text-white p-6">
                  <h2 className="text-2xl font-bold">{category.category}</h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {category.questions.map((faq, index) => {
                      const globalIndex = categoryIndex * 100 + index;
                      const isOpen = openItems.includes(globalIndex);
                      
                      return (
                        <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                          <button
                            onClick={() => toggleItem(globalIndex)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                          >
                            <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-[#A83C56] flex-shrink-0 ml-4" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-[#A83C56] flex-shrink-0 ml-4" />
                            )}
                          </button>
                          
                          {isOpen && (
                            <div className="px-6 pb-4 animate-slide-in-up">
                              <div className="border-t border-gray-200 pt-4">
                                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our customer support team is here to help you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-[#A83C56] to-pink-600 text-white px-8 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                Contact Support
              </button>
              <button className="border-2 border-[#A83C56] text-[#A83C56] px-8 py-3 rounded-2xl font-semibold hover:bg-[#A83C56] hover:text-white transition-all duration-300 hover:scale-105">
                Live Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;