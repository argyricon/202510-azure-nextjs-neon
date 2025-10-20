import { getAllMediaReleases, getMediaReleasesByYear, getAvailableYears } from '@/lib/database'
import YearFilter from '@/components/YearFilter'
import MediaReleaseCard from '@/components/MediaReleaseCard'

interface HomeProps {
  searchParams: {
    year?: string
  }
}

export default async function Home({ searchParams }: HomeProps) {
  const resolvedSearchParams = await searchParams
  const selectedYear = resolvedSearchParams.year || 'all'
  
  // Fetch data based on selected year
  const [releases, availableYears] = await Promise.all([
    selectedYear === 'all' 
      ? getAllMediaReleases() 
      : getMediaReleasesByYear(selectedYear),
    getAvailableYears()
  ])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Media Releases
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse through our collection of media releases and publications
          </p>
        </div>

        {/* Year Filter */}
        <div className="flex justify-center mb-8">
          <YearFilter 
            years={availableYears}
            selectedYear={selectedYear}
          />
        </div>

        {/* Results Count */}
        <div className="mb-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            {releases.length} release{releases.length !== 1 ? 's' : ''} found
            {selectedYear !== 'all' && ` for ${selectedYear}`}
          </p>
        </div>

        {/* Media Releases Grid */}
        {releases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {releases.map((release) => (
              <MediaReleaseCard key={release.id} release={release} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No releases found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {selectedYear !== 'all' 
                ? `No media releases found for ${selectedYear}. Try selecting a different year.`
                : 'No media releases available at the moment.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
