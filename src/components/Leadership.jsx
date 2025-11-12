import { useHomeData } from '../hooks/useHomeData';
import kakaImage from '../images/kaka.jpg'; // Fallback image
import asarkhedSarpanch from '../images/asarkhedSarpanch.jpg';
import dummyImage from '../images/dummy.jpg';

const Leadership = () => {
  const { data, loading } = useHomeData();
  const language = 'mr'; // Default to Marathi

  // Helper to get full image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return dummyImage;
    if (imageUrl.startsWith('http')) return imageUrl;
    
    // API returns URLs like "/api/images/..." 
    // VITE_API_BASE_URL is "http://localhost:5000/api"
    // So we need to remove /api from base URL if URL already starts with /api
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    if (imageUrl.startsWith('/api')) {
      // Remove /api from base URL to avoid double /api
      const baseWithoutApi = baseUrl.replace(/\/api$/, '');
      return `${baseWithoutApi}${imageUrl}`;
    }
    return `${baseUrl}${imageUrl}`;
  };

  // Get leadership data from API
  const leadershipData = data?.leadership;
  const sarpanch = leadershipData?.sarpanch;
  const teamMembers = leadershipData?.teamMembers || [];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Heading with horizontal lines */}
          <div className="flex items-center justify-center mb-8 animate-fade-in">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent via-teal-400 to-teal-600 rounded-full"></div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gradient mx-8 tracking-wide animate-slide-up">
              नेतृत्व
            </h2>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent via-teal-400 to-teal-600 rounded-full"></div>
          </div>

          {/* Descriptive Paragraph */}
          <p className="text-lg md:text-xl text-center text-gray-700 mb-20 max-w-3xl mx-auto leading-relaxed font-medium animate-fade-in">
            आमचे आदरणीय सरपंच नेतृत्व समर्पण, प्रामाणिकपणा आणि विकासाच्या दृष्टिकोनाने करतात.
          </p>
          
          {loading ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600">लोड होत आहे...</p>
            </div>
          ) : (
            <>
              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 animate-fade-in">
                {/* Left Column - Sarpanch Card */}
                <div className="group bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-glow-lg transition-all duration-500 hover:-translate-y-2">
                  <div className="p-3 bg-gradient-to-br from-teal-50 via-blue-50 to-teal-50">
                    <div className="bg-white rounded-2xl p-6">
                      <div className="mb-8 overflow-hidden rounded-2xl shadow-xl relative group">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10"></div>
                          <img 
                            src={getImageUrl(sarpanch?.image)} 
                            alt={sarpanch?.role?.[language] || sarpanch?.role?.mr || 'सरपंच'} 
                            className="w-full h-[420px] object-cover object-center group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                            style={{ imageRendering: 'auto' }}
                          />
                          {/* Decorative Corner */}
                          <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-teal-500/90 to-teal-700/90 rounded-full flex items-center justify-center shadow-2xl z-20">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          </div>
                      </div>
                      <div className="text-center space-y-3">
                        <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-700 via-teal-700 to-blue-800 bg-clip-text text-transparent mb-3">
                          {sarpanch?.name?.[language] || sarpanch?.name?.mr || 'संपूर्ण नाव'}
                        </h3>
                        <div className="inline-block px-6 py-2 bg-gradient-to-r from-teal-100 to-blue-100 rounded-full mb-3 shadow-md">
                          <p className="text-lg font-bold text-teal-800">
                            {sarpanch?.role?.[language] || sarpanch?.role?.mr || 'सरपंच'}
                          </p>
                        </div>
                        {sarpanch?.village && (
                          <p className="text-base text-gray-600 font-semibold">
                            {sarpanch.village?.[language] || sarpanch.village?.mr || ''}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Leadership Description Block */}
                <div className="bg-gradient-to-br from-teal-700 via-teal-800 to-teal-900 rounded-3xl shadow-2xl p-10 md:p-12 flex items-center border border-teal-800/50 relative overflow-hidden group hover:shadow-glow-lg transition-all duration-500">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400 rounded-full blur-3xl"></div>
                  </div>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-2 h-16 bg-gradient-to-b from-white to-teal-200 rounded-full shadow-lg"></div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">आमचे नेतृत्व</h3>
                    </div>
                    <p className="text-white text-lg md:text-xl leading-relaxed text-left font-medium drop-shadow-md">
                      {sarpanch?.description?.[language] || sarpanch?.description?.mr || 'गावाच्या सर्वांगीण विकासासाठी, शेतकऱ्यांच्या प्रगतीसाठी, महिला बालकांच्या कल्याणासाठी तसेच सामाजिक ऐक्य राखण्यासाठी आमचे सरपंच नेहमीच पुढाकार घेतात. ग्रामस्थांच्या सक्रिय सहभागाने, पंचायत प्रगती आणि एकतेसाठी काम करते.'}
                    </p>
                    <div className="pt-6 flex items-center gap-3">
                      <div className="w-12 h-1 bg-white rounded-full"></div>
                      <div className="w-3 h-3 bg-white rounded-full shadow-lg"></div>
                      <div className="w-20 h-1 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Members Section - Three Cards */}
              <div className="mt-28 md:mt-36">
                <h3 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-gradient animate-fade-in">
                  आमची टीम
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                  {teamMembers.length > 0 ? (
                    teamMembers.map((member, index) => (
                      <div 
                        key={member.id}
                        className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
                          <img 
                            src={getImageUrl(member.image)} 
                            alt={member.role?.[language] || member.role?.mr || 'सदस्य'} 
                            className="w-full h-[380px] object-cover object-center group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                            style={{ imageRendering: 'auto' }}
                          />
                        </div>
                        <div className="p-8 text-center space-y-3 bg-gradient-to-b from-white to-gray-50">
                          <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-teal-700 bg-clip-text text-transparent mb-3">
                            {member.name?.[language] || member.name?.mr || 'संपूर्ण नाव'}
                          </h3>
                          <div className="inline-block px-5 py-2 bg-gradient-to-r from-teal-100 to-blue-100 rounded-full mb-2 shadow-md">
                            <p className="text-base font-bold text-teal-800">
                              {member.role?.[language] || member.role?.mr || 'सदस्य'}
                            </p>
                          </div>
                          {member.village && (
                            <p className="text-sm text-gray-600 font-semibold">
                              {member.village?.[language] || member.village?.mr || ''}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    // Show 3 default placeholder cards when no team members
                    [1, 2, 3].map((index) => (
                      <div 
                        key={`placeholder-${index}`}
                        className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
                          <img 
                            src={index === 2 ? asarkhedSarpanch : dummyImage} 
                            alt={index === 1 ? 'उपसरपंच' : index === 2 ? 'ग्राम पंचायत अधिकारी' : 'सदस्य'} 
                            className="w-full h-[380px] object-cover object-center group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-8 text-center space-y-3 bg-gradient-to-b from-white to-gray-50">
                          <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-700 to-teal-700 bg-clip-text text-transparent mb-3">
                          चेतना भास्कर गांगुर्डे
                          </h3>
                          <div className="inline-block px-5 py-2 bg-gradient-to-r from-teal-100 to-blue-100 rounded-full mb-2 shadow-md">
                            <p className="text-base font-bold text-teal-800">
                              {index === 1 ? 'उपसरपंच' : index === 2 ? 'ग्राम पंचायत अधिकारी' : 'सदस्य'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
