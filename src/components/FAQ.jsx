import React, { useState } from 'react';
import Card from './Card';
import Badge from './Badge';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How does ADmyBRAND AI generate marketing content?',
      answer: 'Our AI uses advanced natural language processing and machine learning models trained on millions of high-performing marketing campaigns. It analyzes your brand voice, target audience, and campaign objectives to generate personalized content that aligns with your marketing goals.'
    },
    {
      question: 'Can I integrate ADmyBRAND with my existing marketing tools?',
      answer: 'Absolutely! ADmyBRAND AI integrates with 50+ popular marketing platforms including Facebook Ads, Google Ads, HubSpot, Mailchimp, Hootsuite, and many more. Our API also allows for custom integrations with your existing tech stack.'
    },
    {
      question: 'How accurate are the AI-generated insights and predictions?',
      answer: 'Our AI models achieve 85-92% accuracy in campaign performance predictions based on historical data and market trends. The system continuously learns from your campaigns and improves its accuracy over time. We also provide confidence scores for all predictions.'
    },
    {
      question: 'Is my data secure with ADmyBRAND AI?',
      answer: 'Security is our top priority. We use enterprise-grade encryption, comply with GDPR and CCPA regulations, and maintain SOC 2 Type II certification. Your data is never shared with third parties and you maintain full ownership of all your marketing data and generated content.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer 24/7 customer support via chat, email, and phone. Professional and Enterprise plans include dedicated account managers, onboarding assistance, and priority support. We also provide extensive documentation, video tutorials, and regular training webinars.'
    },
    {
      question: 'Can I cancel my subscription at any time?',
      answer: 'Yes, you can cancel your subscription at any time with no cancellation fees. Your account will remain active until the end of your current billing period, and you\'ll retain access to all your data and generated content even after cancellation.'
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Most customers see measurable improvements in their campaign performance within the first 2-4 weeks of using ADmyBRAND AI. However, the AI learns and optimizes continuously, so results typically improve significantly over the first 90 days as the system adapts to your specific brand and audience.'
    },
    {
      question: 'Do you offer custom AI model training for Enterprise clients?',
      answer: 'Yes! Enterprise clients can request custom AI model training using their specific brand data, industry terminology, and performance metrics. This creates a truly personalized AI that understands your unique business context and marketing style.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="md" className="mb-4">
            ❓ Frequently Asked Questions
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Got{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Questions?
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Find answers to the most common questions about ADmyBRAND AI Suite and how it can transform your marketing.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card 
              key={index}
              variant="outline"
              padding="none"
              className={`transition-all duration-300 animate-slide-up ${
                openIndex === index ? 'border-primary-300 shadow-md' : 'hover:border-neutral-300'
              }`}
              style={{animationDelay: `${index * 0.05}s`}}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-neutral-50 rounded-xl transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-neutral-900 pr-4">
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}>
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openIndex === index 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0 overflow-hidden'
              }`}>
                <div className="px-6 pb-6">
                  <p className="text-neutral-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <Card variant="gradient" className="inline-block">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-neutral-900 mb-1">
                  Still have questions?
                </h3>
                <p className="text-neutral-600">
                  Our team is here to help you get started.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <button className="px-6 py-2 text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200">
                  Contact Support
                </button>
                <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
                  Schedule Demo
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQ;