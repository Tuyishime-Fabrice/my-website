import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, BookOpen, TrendingUp, Award, Target } from 'lucide-react';

const Home: React.FC = () => {
  const highlights = [
    {
      icon: Calendar,
      title: 'Monthly Workshops',
      description: 'Hands-on learning sessions covering advanced mathematical concepts and statistical analysis.',
    },
    {
      icon: Users,
      title: 'Peer Collaboration',
      description: 'Connect with fellow students for study groups, research projects, and academic support.',
    },
    {
      icon: TrendingUp,
      title: 'Career Development',
      description: 'Professional development opportunities and industry connections for future careers.',
    },
  ];

  const upcomingEvents = [
    {
      date: 'March 15, 2025',
      title: 'Introduction to Machine Learning',
      type: 'Workshop',
    },
    {
      date: 'March 22, 2025',
      title: 'Statistical Analysis Seminar',
      type: 'Seminar',
    },
    {
      date: 'April 5, 2025',
      title: 'Mathematics Competition',
      type: 'Competition',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Mathematics and Statistics
              <span className="block text-emerald-300">Students' Association</span>
              <span className="block text-2xl md:text-3xl font-medium mt-2 text-blue-200">of Rwanda</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Connecting students in Applied Mathematics & Statistics at the University of Rwanda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/membership"
                className="inline-flex items-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                Join MSAR
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition-all duration-200 hover:scale-105"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Empowering Tomorrow's
              <span className="text-emerald-600"> Mathematical Minds</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              MSAR is dedicated to fostering excellence in mathematics and statistics education at the University of Rwanda. 
              We create opportunities for students to collaborate, learn from industry experts, and develop the skills needed 
              for successful careers in data science, research, and analytical fields.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center text-blue-900 font-semibold hover:text-emerald-600 transition-colors duration-200"
            >
              Read our full story
              <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the opportunities and resources available through MSAR membership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                >
                  <div className="bg-gradient-to-br from-blue-900 to-emerald-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{highlight.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Upcoming Events
              </h2>
              <p className="text-lg text-gray-600">
                Join us for exciting learning opportunities and networking events
              </p>
            </div>
            <Link
              to="/events"
              className="mt-6 lg:mt-0 inline-flex items-center text-blue-900 font-semibold hover:text-emerald-600 transition-colors duration-200"
            >
              View all events
              <span className="ml-1">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                    {event.type}
                  </span>
                  <span className="text-sm text-gray-500">{event.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-blue-900 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Award className="h-16 w-16 mx-auto mb-6 text-emerald-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Advance Your Mathematical Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join MSAR today and connect with Rwanda's brightest mathematics and statistics students. 
            Together, we'll solve problems, share knowledge, and build the future.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105 hover:shadow-lg"
          >
            <Target className="h-5 w-5 mr-2" />
            Become a Member
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;