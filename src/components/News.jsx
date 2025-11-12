import neesImage from '../images/nees.jpg';

const News = () => {
  const newsItems = [
    {
      id: 1,
      image: neesImage,
      title: 'तरुणांच्या पुढाकारातून गावात नव्या रोजगार संधी निर्माण झाल्या',
      description: 'गावातील तरुणांनी एकत्र येऊन उद्योजकतेचा नवा मार्ग स्वीकारला असून त्यातून रोजगाराच्या अनेक संधी निर्माण झाल्या आहेत. स्थानिक पातळीवर...',
      date: '24 Sep 2025',
      category: 'न्युज/अपडेट्स',
      village: 'वडाळीभोई'
    },
    {
      id: 2,
      image: neesImage,
      title: 'शेतकऱ्यांसाठी योजना आणि आर्थिक मदत',
      description: 'शेतकरी आपली शेती सुधारण्यासाठी आणि आर्थिक स्थिती मजबूत करण्यासाठी विविध सरकारी योजना आणि मदतीचा लाभ घेऊ शकतो. या...',
      date: '22 Sep 2025',
      category: 'न्युज/अपडेट्स',
      village: 'वडाळीभोई'
    },
    {
      id: 3,
          image: neesImage,
      title: 'गावातील पाणीपुरवठा आणि पाणी व्यवस्थापन',
      description: 'गावात पाणी हा जीवनाचा कणा आहे. पिण्यासाठी शुद्ध पाणी, शेतीसाठी सिंचन आणि दैनंदिन वापरासाठी आवश्यक पाणी योग्य प्रमाणात...',
      date: '22 Sep 2025',
      category: 'न्युज/अपडेट्स',
      village: 'वडाळीभोई'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Sub-heading and Line */}
          <div className="mb-6 animate-fade-in">
            <p className="text-sm text-gray-500 text-center mb-3 font-semibold uppercase tracking-wider">माहिती</p>
            <div className="h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent w-32 mx-auto rounded-full"></div>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gradient animate-slide-up">
            न्युज/अपडेट्स
          </h2>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {newsItems.map((item, index) => (
              <div 
                key={item.id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image Container with Avatar Overlay */}
                <div className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-[280px] object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Avatar Icon Overlapping Bottom-Left */}
                  <div className="absolute bottom-4 left-4 w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full border-3 border-white flex items-center justify-center shadow-xl z-20 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-teal-700 shadow-lg">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Metadata Bar */}
                <div className="px-6 pt-5 pb-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-50 rounded-full">
                      <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="font-semibold text-teal-700">{item.village}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span className="font-semibold text-blue-700">{item.date}</span>
                    </div>
                  </div>
                </div>

                {/* News Title */}
                <div className="px-6 pb-4">
                  <h3 className="text-xl md:text-2xl font-extrabold text-gray-800 mb-3 group-hover:text-teal-700 transition-colors duration-300 leading-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="px-6 pb-8">
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <a href="#" className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      <span>अधिक वाचा</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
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

export default News;

