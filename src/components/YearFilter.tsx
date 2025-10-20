'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface YearFilterProps {
  years: string[]
  selectedYear: string
}

export default function YearFilter({ years, selectedYear }: YearFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleYearChange = (year: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (year === 'all') {
      params.delete('year')
    } else {
      params.set('year', year)
    }
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="flex items-center gap-4 mb-8">
      <label htmlFor="year-select" className="text-lg font-semibold text-gray-700 dark:text-gray-300">
        Filter by Year:
      </label>
      <select
        id="year-select"
        value={selectedYear}
        onChange={(e) => handleYearChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-[120px]"
      >
        <option value="all">All Years</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  )
}
