const Achievements = () => {
  const stats = [
    {
      id: 1,
      value: '-',
      label: 'साक्षरता दर'
    },
    {
      id: 2,
      value: '-',
      label: 'हेक्टर जमीन'
    },
    {
      id: 3,
      value: '-',
      label: 'शिक्षण केंद्र'
    },
    {
      id: 4,
      value: '-',
      label: 'स्वच्छ पाण्याची सोय'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Dotted Line */}
          <div className="flex justify-center mb-6 animate-fade-in">
            <div className="w-40 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent rounded-full"></div>
          </div>

          {/* Sub-heading */}
          <p className="text-center text-gray-600 mb-3 text-lg font-semibold animate-slide-up">
            आमचे गाव, आमची ओळख
          </p>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gradient animate-slide-up">
            एक गाव – अनेक उपलब्धी
          </h2>

          {/* Statistics Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div 
                key={stat.id}
                className="group bg-white rounded-2xl shadow-lg p-8 md:p-10 text-center hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-3 hover:border-teal-300 animate-fade-in relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-transparent to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon Circle */}
                <div className="relative z-10 mb-4 flex justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                <div className="relative z-10">
                  <div className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-teal-600 via-teal-700 to-teal-800 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-base md:text-lg text-gray-700 font-bold group-hover:text-teal-700 transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

