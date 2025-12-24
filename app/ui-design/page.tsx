'use client'

export default function UIDesignPage() {
  return (
    <div className="min-h-screen bg-white p-6 md:p-10 lg:p-16">
      <div className="relative max-w-5xl mx-auto">
        
        {/* Small Pink Square - top right corner */}
        <div className="absolute top-0 right-0 w-4 h-4 md:w-5 md:h-5 bg-pink-400"></div>
        
        {/* Small Blue Diamond - above and slightly to the left of "30" */}
        <div 
          className="absolute w-4 h-4 md:w-5 md:h-5 bg-blue-600 transform rotate-45"
          style={{ top: '1%', left: '6%' }}
        ></div>
        
        {/* Small Red Rotated Square - to the left of "HOURS" */}
        <div 
          className="absolute w-4 h-4 md:w-5 md:h-5 border-2 border-red-600 transform rotate-45 bg-transparent"
          style={{ top: '15%', left: '3%' }}
        ></div>
        
        {/* Small Blue Diamond - below and to the right of "HOURS" */}
        <div 
          className="absolute w-4 h-4 md:w-5 md:h-5 bg-blue-600 transform rotate-45"
          style={{ top: '19%', left: '48%' }}
        ></div>
        
        {/* Blurred Golden-Yellow Ring - partially overlapping "OF ..." text and extending to the right */}
        <div 
          className="absolute rounded-full border-3 md:border-4 border-yellow-400 bg-transparent"
          style={{ 
            width: '60px',
            height: '60px',
            top: '14%', 
            left: '36%',
            filter: 'blur(3px)',
            opacity: 0.6
          }}
        ></div>

        {/* Main Content */}
        <div className="relative z-10">
          
          {/* Large "30" - bold blue numbers */}
          <div>
            <h1 
              className="text-[9rem] md:text-[13rem] lg:text-[16rem] font-extrabold text-blue-600 leading-none"
              style={{ 
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontWeight: 900,
                lineHeight: '0.9'
              }}
            >
              30
            </h1>
          </div>

          {/* "HOURS OF ..." - bold black capital letters, directly below */}
          <div className="mb-6 md:mb-8">
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-black uppercase leading-tight"
              style={{ 
                fontFamily: 'Arial, Helvetica, sans-serif',
                fontWeight: 900,
                letterSpacing: '0.01em',
                lineHeight: '1.1'
              }}
            >
              HOURS OF ...
            </h2>
          </div>

          {/* Activity List - left-aligned, smaller black text */}
          <div className="space-y-2.5 md:space-y-3.5 text-black">
            <p 
              className="text-sm md:text-base lg:text-lg font-bold uppercase leading-relaxed"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700 }}
            >
              DESIGING / BUILDING / CODING / HACKING
            </p>
            <p 
              className="text-sm md:text-base lg:text-lg font-bold uppercase leading-relaxed"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700 }}
            >
              NETWORKING / FRIENDS / MENTORS / COMPEITIONS
            </p>
            <p 
              className="text-sm md:text-base lg:text-lg font-bold uppercase leading-relaxed"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700 }}
            >
              COFFEE / TEA / GREEN TEA / FOOD / SNACKS / SWAGS / T-SHIRTS
            </p>
            <p 
              className="text-sm md:text-base lg:text-lg font-bold uppercase leading-relaxed"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700 }}
            >
              SUPER FAST INTERNET / TALKS / DID WE MENTION GREEN TEA ? / PRIZES / BRAND NEW APIs
            </p>
            <p 
              className="text-sm md:text-base lg:text-lg font-bold uppercase leading-relaxed"
              style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700 }}
            >
              AND / A WHOLE / LOT MORE
            </p>
          </div>

          {/* Short, thick black horizontal line - slightly indented from left */}
          <div className="mt-6 md:mt-8 ml-3 md:ml-5">
            <div className="h-2.5 md:h-3 bg-black w-28 md:w-40"></div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12 md:mt-16 text-center">
          <a
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors text-sm md:text-base"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
