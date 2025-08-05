import React from 'react';
import Card from './Card';
import Button from './Button';
import Badge from './Badge';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 29,
      period: 'month',
      description: 'Perfect for small businesses and startups',
      badge: null,
      features: [
        '5 AI-generated campaigns per month',
        'Basic analytics dashboard',
        '3 social media integrations',
        'Email support',
        '1 user account',
        'Campaign templates',
        'A/B testing (basic)',
      ],
      cta: 'Start Free Trial',
      variant: 'secondary'
    },
    {
      name: 'Professional',
      price: 99,
      period: 'month',
      description: 'Ideal for growing marketing teams',
      badge: 'Most Popular',
      features: [
        '50 AI-generated campaigns per month',
        'Advanced analytics & insights',
        '15+ platform integrations',
        'Priority support',
        '5 user accounts',
        'Custom brand templates',
        'Advanced A/B testing',
        'Audience intelligence',
        'Automated optimization',
      ],
      cta: 'Get Started',
      variant: 'primary'
    },
    {
      name: 'Enterprise',
      price: 299,
      period: 'month',
      description: 'Comprehensive solution for large organizations',
      badge: 'Best Value',
      features: [
        'Unlimited AI-generated campaigns',
        'Enterprise analytics suite',
        '50+ platform integrations',
        'Dedicated account manager',
        'Unlimited users',
        'White-label solutions',
        'Advanced automation',
        'Custom AI model training',
        'API access',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
      variant: 'accent'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <Badge variant="primary" size="md" className="mb-4">
            💰 Simple Pricing
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Start free and scale as you grow. All plans include our core AI features with no hidden fees or setup costs.
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex items-center justify-center mb-12">
          <div className="bg-neutral-100 p-1 rounded-xl">
            <div className="flex items-center">
              <button className="px-6 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg transition-all duration-200">
                Monthly
              </button>
              <button className="px-6 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-all duration-200">
                Annual
              </button>
            </div>
          </div>
          <Badge variant="accent" size="sm" className="ml-4">
            Save 20%
          </Badge>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              variant={plan.name === 'Professional' ? 'elevated' : 'default'}
              className={`relative animate-slide-up ${
                plan.name === 'Professional' 
                  ? 'ring-2 ring-primary-500 scale-105 shadow-2xl' 
                  : 'hover:shadow-lg'
              }`}
              style={{animationDelay: `${index * 0.1}s`}}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge variant="accent" size="md">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              
              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-neutral-600 mb-6">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-neutral-900">
                    ${plan.price}
                  </span>
                  <span className="text-neutral-600 ml-2">
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-neutral-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button 
                variant={plan.variant}
                size="lg"
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <p className="text-neutral-600 mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm text-neutral-500">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              SSL Secured
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              24/7 Support
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              Cancel Anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;