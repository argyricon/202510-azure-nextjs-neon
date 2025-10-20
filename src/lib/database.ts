import { prisma } from './prisma'

export interface MediaRelease {
  id: string
  period: string
  title: string
  publishDate: Date
  content: string
  updatedAt: Date
  createdAt: Date
}

export async function getAllMediaReleases(): Promise<MediaRelease[]> {
  try {
    const releases = await prisma.mediaRelease.findMany({
      orderBy: {
        publishDate: 'desc'
      }
    })
    return releases
  } catch (error) {
    console.error('Error fetching media releases:', error)
    throw new Error('Failed to fetch media releases')
  }
}

export async function getMediaReleasesByYear(year: string): Promise<MediaRelease[]> {
  try {
    const startDate = new Date(`${year}-01-01`)
    const endDate = new Date(`${year}-12-31`)
    
    const releases = await prisma.mediaRelease.findMany({
      where: {
        publishDate: {
          gte: startDate,
          lte: endDate
        }
      },
      orderBy: {
        publishDate: 'desc'
      }
    })
    return releases
  } catch (error) {
    console.error('Error fetching media releases by year:', error)
    throw new Error('Failed to fetch media releases by year')
  }
}

export async function getAvailableYears(): Promise<string[]> {
  try {
    const releases = await prisma.mediaRelease.findMany({
      select: {
        publishDate: true
      },
      orderBy: {
        publishDate: 'desc'
      }
    })
    
    const years = [...new Set(releases.map(release => 
      release.publishDate.getFullYear().toString()
    ))]
    
    return years.sort((a, b) => b.localeCompare(a))
  } catch (error) {
    console.error('Error fetching available years:', error)
    throw new Error('Failed to fetch available years')
  }
}
