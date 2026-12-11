import { useEffect, useState } from 'react'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import AboutSection from '../components/portfolio/AboutSection'
import AchievementsSection from '../components/portfolio/AchievementsSection'
import ContactSection from '../components/portfolio/ContactSection'
import FunCornerSection from '../components/portfolio/FunCornerSection'
import GallerySection from '../components/portfolio/GallerySection'
import HeroSection from '../components/portfolio/HeroSection'
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CATEGORIES,
  DEFAULT_FUN_CONTENTS,
  DEFAULT_IMAGES,
  DEFAULT_PROFILE,
  DEFAULT_SOCIAL_LINKS,
} from '../data/defaults'
import { fetchPublicPortfolioData } from '../lib/portfolioService'

export default function HomePage() {
  const [data, setData] = useState({
    profile: DEFAULT_PROFILE,
    categories: DEFAULT_CATEGORIES,
    images: DEFAULT_IMAGES,
    achievements: DEFAULT_ACHIEVEMENTS,
    funContents: DEFAULT_FUN_CONTENTS,
    socialLinks: DEFAULT_SOCIAL_LINKS,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchPublicPortfolioData()
      .then((res) => {
        if (active) {
          setData(res)
        }
      })
      .catch(() => {
        // Keep authentic baseline defaults visible if database cannot be reached yet
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar
        name={data.profile?.name}
        school={data.profile?.school}
        className={data.profile?.class_name}
        avatarUrl={data.profile?.avatar_url}
      />
      <main className="flex-1">
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <GallerySection
          images={data.images}
          categories={data.categories}
          loading={loading}
        />
        <AchievementsSection achievements={data.achievements} loading={loading} />
        <FunCornerSection funContents={data.funContents} />
        <ContactSection profile={data.profile} socialLinks={data.socialLinks} />
      </main>
      <Footer profile={data.profile} />
    </div>
  )
}
