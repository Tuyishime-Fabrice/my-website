import React from 'react';
import { Users, CheckCircle, Star, UserPlus, Award, BookOpen, Network, TrendingUp } from 'lucide-react';

const Membership: React.FC = () => {
  const benefits = [
    {
      icon: BookOpen,
      title: 'Academic Resources',
      description: 'Access to exclusive study materials, past exams, and research databases.',
    },
    {
      icon: Network,
      title: 'Networking Opportunities',
      description: 'Connect with alumni, industry professionals, and fellow students.',
    },
    {
      icon: TrendingUp,
      title: 'Career Development',
      description: 'Resume workshops, interview preparation, and job placement assistance.',
    },
    {
      icon: Award,
      title: 'Competition Access',
      description: 'Participate in mathematics competitions and represent MSAR nationally.',
    },
    {
      icon: Users,
      title: 'Study Groups',
      description: 'Join organized study sessions and collaborative learning groups.',
    },
    {
      icon: Star,
      title: 'Recognition Programs',
      description: 'Academic excellence awards and leadership development opportunities.',
    },
  ];

  const membershipSteps = [
    {
      step: 1,
      title: 'Check Eligibility',
      description: 'Ensure you\'re enrolled in Mathematics, Statistics, or Applied Mathematics at UR.',
    },
    {
      step: 2,
      title: 'Complete Application',
      description: 'Fill out our membership form with your academic and personal information.',
    },
    {
      step: 3,
      title: 'Attend Orientation',
      description: 'Join our welcome session to meet other members and learn about MSAR.',
    },
    {
      step: 4,
      title: 'Start Participating',
      description: 'Begin attending events, joining study groups, and accessing member benefits.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <UserPlus className="h-16 w-16 mx-auto mb-6 text-emerald-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Join MSAR</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Become part of Rwanda's most dynamic community of mathematics and statistics students
          </p>
          <button className="inline-flex items-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg">
            Apply for Membership
          </button>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Join MSAR?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Membership opens doors to exclusive opportunities, resources, and a supportive community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 group hover:-translate-y-1"
                >
                  <div className="bg-gradient-to-br from-blue-900 to-emerald-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Membership Process */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How to Become a Member</h2>
            <p className="text-lg text-gray-600">
              Follow these simple steps to join our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {membershipSteps.map((step, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-emerald-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-200">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < membershipSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-200">
                      <div className="w-1/2 h-full bg-gradient-to-r from-blue-900 to-emerald-600"></div>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Stats */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-emerald-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="bg-white p-6 rounded-xl shadow-sm group-hover:shadow-lg transition-all duration-300">
                <div className="text-3xl font-bold text-blue-900 mb-2">350+</div>
                <div className="text-gray-600">Active Members</div>
              </div>
            </div>
            <div className="group">
              <div className="bg-white p-6 rounded-xl shadow-sm group-hover:shadow-lg transition-all duration-300">
                <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
                <div className="text-gray-600">Events per Year</div>
              </div>
            </div>
            <div className="group">
              <div className="bg-white p-6 rounded-xl shadow-sm group-hover:shadow-lg transition-all duration-300">
                <div className="text-3xl font-bold text-purple-600 mb-2">25+</div>
                <div className="text-gray-600">Industry Partners</div>
              </div>
            </div>
            <div className="group">
              <div className="bg-white p-6 rounded-xl shadow-sm group-hover:shadow-lg transition-all duration-300">
                <div className="text-3xl font-bold text-orange-600 mb-2">95%</div>
                <div className="text-gray-600">Graduate Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-blue-900 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Users className="h-16 w-16 mx-auto mb-6 text-emerald-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Take the next step in your academic journey. Join MSAR today and unlock your potential in mathematics and statistics.
          </p>
          <div className="space-y-4">
            <button className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105 hover:shadow-lg">
              <CheckCircle className="h-5 w-5 mr-2" />
              Complete Membership Application
            </button>
            <p className="text-blue-200 text-sm">
              Questions about membership? <a href="/contact" className="underline hover:text-white">Contact us</a> for more information.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership;