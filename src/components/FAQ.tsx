import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const faqData = [
    {
      id: 'subscribe',
      question: 'How to Subscribe to an IPO?',
      answer: [
        'Step 1: Login to your respective service provider.',
        'Step 2: Click on the IPO button.',
        'Step 3: Fill out the required bid and enter the relevant details.',
        'Step 4: Your subscription will be completed once you make the payment or give permission.'
      ]
    },
    {
      id: 'buy-first-day',
      question: 'Should I buy an IPO first day?',
      answer: [
        'Buying an IPO on the first day can be risky due to high volatility.',
        'Research the company fundamentals before investing.',
        'Consider waiting for price stabilization.',
        'Consult with financial advisors for personalized advice.'
      ]
    },
    {
      id: 'know-good-ipo',
      question: 'How do you know if an IPO is good?',
      answer: [
        'Research the company\'s financial health and business model.',
        'Check the company\'s growth prospects and market position.',
        'Review the IPO pricing and valuation.',
        'Look at the management team and their track record.'
      ]
    },
    {
      id: 'check-start-date',
      question: 'How to check IPO start date?',
      answer: [
        'Check our IPO calendar for upcoming dates.',
        'Visit the company\'s official website.',
        'Monitor financial news and market updates.',
        'Subscribe to our notifications for alerts.'
      ]
    },
    {
      id: 'issue-size',
      question: 'What is issue size?',
      answer: [
        'Issue size refers to the total value of shares being offered.',
        'It indicates the amount of capital the company aims to raise.',
        'Larger issue sizes may indicate bigger companies or expansion plans.',
        'Issue size affects liquidity and market impact.'
      ]
    },
    {
      id: 'lot-size',
      question: 'How many shares in a lot?',
      answer: [
        'Lot size varies for each IPO and is specified in the offer document.',
        'It represents the minimum number of shares you can apply for.',
        'Lot sizes are designed to make IPOs accessible to retail investors.',
        'You can apply for multiple lots subject to maximum limits.'
      ]
    },
    {
      id: 'lot-size-calculated',
      question: 'How is the lot size calculated?',
      answer: [
        'Lot size is determined by the company and merchant bankers.',
        'It\'s calculated to ensure broad participation.',
        'Regulatory guidelines influence lot size determination.',
        'The goal is to balance accessibility with efficient allocation.'
      ]
    },
    {
      id: 'price-band',
      question: 'Who decides the IPO price band?',
      answer: [
        'The company and its merchant bankers decide the price band.',
        'It\'s based on company valuation and market conditions.',
        'Regulatory approval is required for the price band.',
        'Investor feedback during roadshows may influence pricing.'
      ]
    },
    {
      id: 'ipo-gmp',
      question: 'What is IPO GMP?',
      answer: [
        'GMP stands for Grey Market Premium.',
        'It\'s the premium at which IPO shares trade before listing.',
        'GMP indicates market sentiment about the IPO.',
        'It\'s an unofficial market and comes with risks.'
      ]
    },
    {
      id: 'how-many-lots',
      question: 'How many lots should I apply for IPO?',
      answer: [
        'Consider your risk tolerance and investment capacity.',
        'Diversify across multiple IPOs rather than putting all money in one.',
        'Follow the 5-10% rule for IPO allocation in your portfolio.',
        'Consult with financial advisors for personalized advice.'
      ]
    }
  ];

  const toggleQuestion = (questionId: string) => {
    setOpenQuestion(openQuestion === questionId ? null : questionId);
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-1">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions?</h2>
        <p className="text-600 mb-8">
          Find answers to common questions that come in your mind related to IPO
        </p>

        <div className="space-y-4">
          {faqData.map((faq) => (
            <div key={faq.id} className="bg-white rounded-lg shadow-sm">
              <button
                onClick={() => toggleQuestion(faq.id)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className=" font-bold text-900">{faq.question}</span>
                <span className="text-xl text-indigo-600 font-bold">
                  {openQuestion === faq.id ? '−' : '+'}
                </span>
              </button>
              
              {openQuestion === faq.id && (
                <div className="px-6 pb-4">
                  <ul className="space-y-2">
                    {faq.answer.map((step, index) => (
                      <li key={index} className="text-600 text-sm font-bold font-medium">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
