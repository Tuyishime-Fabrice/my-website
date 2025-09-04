import React from 'react';
import { Calendar, Clock, MapPin, Users, ChevronRight } from 'lucide-react';

const Events: React.FC = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Introduction to Machine Learning',
      date: 'March 15, 2025',
      time: '2:00 PM - 5:00 PM',
      location: 'Science Building, Room 201',
      type: 'Workshop',
      description: 'Learn the fundamentals of machine learning algorithms and their applications in data analysis.',
      attendees: 45,
      maxAttendees: 60,
    },
    {
      id: 2,
      title: 'Statistical Analysis Seminar',
      date: 'March 22, 2025',
      time: '10:00 AM - 12:00 PM',
      location: 'Mathematics Department Hall',
      type: 'Seminar',
      description: 'Advanced techniques in statistical analysis with real-world case studies.',
      attendees: 32,
      maxAttendees: 50,
    },
    {
      id: 3,
      title: 'Mathematics Competition 2025',
      date: 'April 5, 2025',
      time: '9:00 AM - 4:00 PM',
      location: 'University Main Auditorium',
      type: 'Competition',
      description: 'Annual mathematics competition featuring problem-solving challenges and prizes.',
      attendees: 78,
      maxAttendees: 100,
    },
  ];

  const pastEvents = [
    {
      title: 'Data Visualization Workshop',
      date: 'February 18, 2025',
      type: 'Workshop',
      attendees: 42,
    },
    {
      title: 'Career in Analytics Panel',
      date: 'February 10, 2025',
      type: 'Panel Discussion',
      attendees: 65,
    },
    {
      title: 'Python for Statistics Tutorial',
      date: 'January 28, 2025',
      type: 'Tutorial',
      attendees: 38,
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'workshop':
        return 'bg-blue-100 text-blue-800';
      case 'seminar':
        return 'bg-emerald-100 text-emerald-800';
      case 'competition':
        return 'bg-purple-100 text-purple-800';
      case 'panel discussion':
        return 'bg-orange-100 text-orange-800';
      case 'tutorial':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="h-16 w-16 mx-auto mb-6 text-emerald-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Events & Activities</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover exciting opportunities to learn, network, and grow with fellow mathematics and statistics students
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Upcoming Events</h2>
          
          <div className="space-y-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Users className="h-4 w-4 mr-1" />
                        {event.attendees}/{event.maxAttendees} registered
                      </div>
                    </div>
                    <button className="flex items-center text-blue-900 font-semibold hover:text-emerald-600 transition-colors duration-200 group-hover:translate-x-1">
                      Register Now
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </button>
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{event.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{event.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center text-gray-700">
                      <Calendar className="h-5 w-5 mr-2 text-blue-900" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                      {event.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Recent Events</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                  <span className="text-sm text-gray-500">{event.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{event.title}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {event.attendees} attendees
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Hosting CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-emerald-600 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Want to Host an Event?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Have an idea for a workshop, seminar, or educational event? We'd love to help you bring it to life!
          </p>
          <button className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105">
            Propose an Event
          </button>
        </div>
      </section>
    </div>
  );
};

export default Events;