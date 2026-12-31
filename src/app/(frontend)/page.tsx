import { HomePageSections } from '@/blocks/HomePageSections'
import { getHomePage } from '@/lib/content'

export default async function HomePage() {
  return <HomePageSections content={await getHomePage()} />
}
