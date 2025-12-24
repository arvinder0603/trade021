import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-4 text-slate-800 dark:text-slate-100">
            Assignment - 021Trade
          </h1>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-12 text-lg">
            Complete implementation of Marketwatch and UI Design
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Link 
              href="/marketwatch"
              className="group bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
                  Task 1: Marketwatch
                </h2>
                <svg 
                  className="w-6 h-6 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Interactive stock market watchlist with custom drag-and-drop reordering functionality.
              </p>
            </Link>

            <Link 
              href="/ui-design"
              className="group bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
                  Task 2: UI Design
                </h2>
                <svg 
                  className="w-6 h-6 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Pixel-perfect responsive UI implementation using Next.js and Tailwind CSS.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

