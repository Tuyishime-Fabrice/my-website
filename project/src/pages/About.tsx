import React from 'react';
import { Target, Eye, Users, BookOpen, TrendingUp, Award } from 'lucide-react';

const About: React.FC = () => {
  const objectives = [
    {
      icon: BookOpen,
      title: 'Academic Excellence',
      description: 'Promote high standards in mathematics and statistics education through collaborative learning.',
    },
    {
      icon: Users,
      title: 'Peer Collaboration',
      description: 'Foster meaningful connections and partnerships among students for mutual academic growth.',
    },
    {
      icon: TrendingUp,
      title: 'Research Innovation',
      description: 'Support and encourage research initiatives in applied mathematics and statistical analysis.',
    },
    {
      icon: Award,
      title: 'Career Development',
      description: 'Provide professional development opportunities and industry networking for future careers.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About MSAR</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Building a community of passionate mathematics and statistics students at the University of Rwanda
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-blue-900 p-3 rounded-lg mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To create a supportive and dynamic community that empowers mathematics and statistics students 
                at the University of Rwanda to excel academically, develop professionally, and contribute 
                meaningfully to Rwanda's growing data-driven economy.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-emerald-600 p-3 rounded-lg mr-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                To be the premier platform for mathematics and statistics students in Rwanda, fostering 
                innovation, research excellence, and producing graduates who are leaders in analytical 
                thinking and problem-solving across various industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Objectives</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We strive to achieve these key goals to benefit all our members and the broader academic community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective, index) => {
              const IconComponent = objective.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-blue-900 to-emerald-600 p-3 rounded-lg group-hover:scale-110 transition-transform duration-200">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{objective.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{objective.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Can Join */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="h-16 w-16 mx-auto mb-6 text-emerald-600" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Who Can Join MSAR?</h2>
          <div className="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-xl border border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              MSAR welcomes all students enrolled in mathematics, statistics, and applied mathematics programs 
              at the University of Rwanda. Whether you're an undergraduate or graduate student, if you're 
              passionate about mathematical sciences and statistical analysis, you belong here.
            </p>
            <ul className="text-left max-w-2xl mx-auto space-y-3">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></span>
                Applied Mathematics students
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></span>
                Statistics students
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></span>
                Pure Mathematics students
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3"></span>
                Related mathematical sciences students
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;