import React, { useState, useEffect } from 'react';
import Card from './Card';
import Badge from './Badge';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Director',
      company: 'TechFlow Inc.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'ADmyBRAND AI has completely transformed our marketing approach. We\'ve seen a 300% increase in campaign performance and saved 20 hours per week on content creation.',
      highlight: '300% increase in performance'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CEO',
      company: 'GrowthLab',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'The AI-powered insights have given us a competitive edge we never had before. Our ROI has improved by 250% since implementing ADmyBRAND AI suite.',
      highlight: '250% ROI improvement'
    },
    {
      name: 'Emily Johnson',
      role: 'Digital Marketing Manager',
      company: 'InnovateCorp',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'Finally, a marketing tool that actually understands our brand voice. The AI generates content that sounds exactly like our team wrote it, but in a fraction of the time.',
      highlight: 'Perfect brand voice match'
    },
    {
      name: 'David Park',
      role: 'Growth Marketing Lead',
      company: 'ScaleUp Ventures',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'The multi-channel automation is a game-changer. We\'re now running consistent campaigns across 12 platforms with the same effort it used to take for just 2.',
      highlight: '12 platforms automated'
    },
    {
      name: 'Lisa Thompson',
      role: 'Brand Manager',
      company: 'CreativeHub',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'The audience intelligence feature uncovered customer segments we didn\'t even know existed. Our targeting precision has improved dramatically.',
      highlight: 'Discovered new segments'
    },
    {
      name: 'Alex Kumar',
      role: 'Performance Marketing Director',
      company: 'DataDriven Co',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      text: 'The predictive analytics saved us from a major campaign disaster. The AI flagged potential issues before we went live, saving us $50K in ad spend.',
      highlight: 'Saved $50K in ad spend'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const prevTestimonial = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="md" className="mb-4">
            ⭐ Customer Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Marketing Leaders
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            See how top companies are transforming their marketing results with ADmyBRAND AI Suite.
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative">
          <Card 
            variant="elevated" 
            className="max-w-4xl mx-auto text-center relative overflow-hidden"
            padding="lg"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500"></div>
            </div>
            
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-2xl md:text-3xl font-medium text-neutral-900 mb-8 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Highlight Badge */}
              <Badge variant="accent" size="md" className="mb-8">
                {testimonials[currentIndex].highlight}
              </Badge>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-neutral-900 text-lg">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-neutral-600">
                    {testimonials[currentIndex].role}
                  </div>
                  <div className="text-sm text-primary-600 font-medium">
                    {testimonials[currentIndex].company}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-neutral-600 hover:text-primary-600 transition-all duration-200 hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-neutral-600 hover:text-primary-600 transition-all duration-200 hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-primary-600 w-8' 
                  : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">10,000+</div>
            <div className="text-neutral-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent-600 mb-2">250%</div>
            <div className="text-neutral-600">Average ROI Increase</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary-600 mb-2">50+</div>
            <div className="text-neutral-600">Platform Integrations</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">99.9%</div>
            <div className="text-neutral-600">Uptime Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;