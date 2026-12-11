import { useEffect, useState } from 'react'
import InstallAppPrompt from '../components/common/InstallAppPrompt'
import WelcomeIntro from '../components/common/WelcomeIntro'
import Footer from '../components/layout/Footer'
import MobileBottomNav from '../components/layout/MobileBottomNav'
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
import { usePwaInstall } from '../hooks/usePwaInstall'
import {
  fetchPublicPortfolioDataFast,
  getCachedPublicPortfolioData,
} from '../lib/publicPortfolioApi'
import { isSupabaseConfigured } from '../lib/supabaseConfig'

function getInitialPortfolioState() {
  const cached = getCachedPublicPortfolioData()
  if (cached) return cached
  return {
    profile: DEFAULT_PROFILE,
    categories: DEFAULT_CATEGORIES,
    images: DEFAULT_IMAGES,
    achievements: DEFAULT_ACHIEVEMENTS,
    funContents: DEFAULT_FUN_CONTENTS,
    socialLinks: DEFAULT_SOCIAL_LINKS,
  }
}

export default function HomePage() {
  const [data, setData] = useState(getInitialPortfolioState)
  const pwa = usePwaInstall()

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    fetchPublicPortfolioDataFast()
      .then((res) => {
        if (active) {
          setData(res)
        }
      })
      .catch(() => {
        // কানেকশন স্লো হলে ক্যাশ বা ডিফল্ট ডেটাই দ্রুত দেখানো হবে
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <WelcomeIntro
        avatarUrl={data.profile?.avatar_url}
        name={data.profile?.name}
      />
      <Navbar
        name={data.profile?.name}
        school={data.profile?.school}
        className={data.profile?.class_name}
        avatarUrl={data.profile?.avatar_url}
        canPromptInstall={pwa.canPromptInstall}
        onInstallClick={pwa.promptInstall}
      />
      <main className="flex-1">
        <HeroSection profile={data.profile} />
        <AboutSection profile={data.profile} />
        <GallerySection
          images={data.images}
          categories={data.categories}
          loading={false}
        />
        <AchievementsSection achievements={data.achievements} loading={false} />
        <FunCornerSection funContents={data.funContents} />
        <ContactSection profile={data.profile} socialLinks={data.socialLinks} />
      </main>
      <Footer profile={data.profile} />
      <MobileBottomNav />
      <InstallAppPrompt
        showBanner={pwa.showBanner}
        canPromptInstall={pwa.canPromptInstall}
        isIos={pwa.isIos}
        onInstall={pwa.promptInstall}
        onDismiss={pwa.dismissPrompt}
      />
    </div>
  )
}
