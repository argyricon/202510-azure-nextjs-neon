import { MediaRelease } from '@/lib/database'

interface MediaReleaseCardProps {
  release: MediaRelease
}

export default function MediaReleaseCard({ release }: MediaReleaseCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(date))
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
          {release.title}
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
          {release.period}
        </span>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Published: {formatDate(release.publishDate)}
        </p>
      </div>
      
      <div className="prose prose-sm max-w-none dark:prose-invert">
        <div 
          className="text-gray-700 dark:text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: release.content }}
        />
      </div>
    </div>
  )
}
