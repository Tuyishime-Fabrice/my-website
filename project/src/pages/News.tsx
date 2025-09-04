import React from 'react';
import { Calendar, User, ChevronRight, Newspaper, Award, Users } from 'lucide-react';

const News: React.FC = () => {
  const newsItems = [
    {
      id: 1,
      title: 'MSAR Students Excel at National Mathematics Olympiad',
      excerpt: 'Five MSAR members secured top positions in the Rwanda National Mathematics Olympiad, demonstrating the excellence of our mathematical community.',
      date: 'March 8, 2025',
      author: 'MSAR Admin',
      category: 'Achievement',
      featured: true,
    },
    {
      id: 2,
      title: 'New Partnership with Rwanda Statistical Institute',
      excerpt: 'MSAR announces an exciting collaboration with NISR to provide internship opportunities and practical training for statistics students.',
      date: 'March 5, 2025',
      author: 'Executive Committee',
      category: 'Partnership',
      featured: true,
    },
    {
      id: 3,
      title: 'Data Science Workshop Series Begins April',
      excerpt: 'Join us for a comprehensive 6-week workshop series covering Python, R, machine learning, and data visualization techniques.',
      date: 'March 1, 2025',
      author: 'Academic Committee',
      category: 'Workshop',
      featured: false,
    },
    {
      id: 4,
      title: 'MSAR Welcomes 150 New Members This Semester',
      excerpt: 'Record enrollment as more students recognize the value of joining Rwanda\'s premier mathematics and statistics association.',
      date: 'February 28, 2025',
      author: 'Membership Team',
      category: 'Membership',
      featured: false,
    },
    {
      id: 5,
      title: 'Research Grant Opportunities for Members',
      excerpt: 'New research funding available for undergraduate and graduate students working on applied mathematics and statistics projects.',
      date: 'February 25, 2025',
      author: 'Research Committee',
      category: 'Opportunity',
      featured: false,
    },
    {
      id: 6,
      title: 'Guest Lecture: AI in Financial Modeling',
      excerpt: 'Distinguished speaker from BNR shares insights on artificial intelligence applications in Rwanda\'s banking sector.',
      date: 'February 20, 2025',
      author: 'Events Team',
      category: 'Lecture',
      featured: false,
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'achievement':
        return 'bg-emerald-100 text-emerald-800';
      case 'partnership':
        return 'bg-blue-100 text-blue-800';
      case 'workshop':
        return 'bg-purple-100 text-purple-800';
      case 'membership':
        return 'bg-orange-100 text-orange-800';
      case 'opportunity':
        return 'bg-green-100 text-green-800';
      case 'lecture':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Newspaper className="h-16 w-16 mx-auto mb-6 text-emerald-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">News & Updates</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Stay informed about the latest achievements, opportunities, and developments within MSAR
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured News */}
        {featuredNews.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured News</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden group hover:-translate-y-1"
                >
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {item.date}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-900 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{item.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-500 text-sm">
                        <User className="h-4 w-4 mr-1" />
                        {item.author}
                      </div>
                      <button className="flex items-center text-blue-900 font-semibold hover:text-emerald-600 transition-colors duration-200">
                        Read More
                        <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Regular News */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {regularNews.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 group hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm mb-4">{item.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {item.date}
                    </div>
                    <button className="flex items-center text-blue-900 font-medium hover:text-emerald-600 transition-colors duration-200">
                      Read
                      <ChevronRight className="h-3 w-3 ml-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="mt-16 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-8 border border-gray-200">
          <div className="text-center max-w-2xl mx-auto">
            <Award className="h-12 w-12 mx-auto mb-4 text-emerald-600" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Stay Updated</h3>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter to receive the latest news, event announcements, and opportunities directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-6 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default News;