import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, RefreshCw } from 'lucide-react'
import AchievementsTab from '../components/admin/AchievementsTab'
import AdminLayout from '../components/admin/AdminLayout'
import CategoriesTab from '../components/admin/CategoriesTab'
import FunCornerTab from '../components/admin/FunCornerTab'
import GalleryTab from '../components/admin/GalleryTab'
import MessagesTab from '../components/admin/MessagesTab'
import OverviewTab from '../components/admin/OverviewTab'
import ProfileTab from '../components/admin/ProfileTab'
import SocialLinksTab from '../components/admin/SocialLinksTab'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { fetchAdminPortfolioData } from '../lib/portfolioService'

export default function AdminDashboardPage() {
  const { adminUser, signOut } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState({
    profile: null,
    categories: [],
    images: [],
    achievements: [],
    funContents: [],
    socialLinks: [],
    messages: [],
  })

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const result = await fetchAdminPortfolioData()
      setData(result)
    } catch (err) {
      setError(err.message || 'ড্যাশবোর্ডের তথ্য লোড করা যায়নি।')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleSignOut = async () => {
    await signOut()
    showToast('নিরাপদে লগআউট সম্পন্ন হয়েছে।', 'info')
    navigate('/admin/login', { replace: true })
  }

  const unreadCount = (data.messages || []).filter((m) => !m.is_read).length

  return (
    <AdminLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      adminUser={adminUser}
      unreadCount={unreadCount}
      onSignOut={handleSignOut}
    >
      {loading ? (
        <div className="card-surface flex items-center justify-center gap-3 rounded-2xl p-12">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-navy-900 border-t-transparent" />
          <span className="text-sm font-semibold text-navy-900">
            পোর্টফোলিওর তথ্য লোড হচ্ছে...
          </span>
        </div>
      ) : error ? (
        <div className="card-surface rounded-2xl p-8 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
          <h2 className="mt-3 text-base font-bold text-navy-950">তথ্য লোড করা যায়নি</h2>
          <p className="mt-1 text-sm text-slate-600">{error}</p>
          <button
            type="button"
            onClick={loadData}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <RefreshCw className="h-4 w-4" />
            আবার চেষ্টা করুন
          </button>
        </div>
      ) : (
        <>
          {activeTab === 'overview' && <OverviewTab data={data} onNavigate={setActiveTab} />}
          {activeTab === 'profile' && (
            <ProfileTab
              key={data.profile?.id || 'default-profile'}
              profile={data.profile}
              onUpdated={(profile) => setData((prev) => ({ ...prev, profile }))}
            />
          )}
          {activeTab === 'gallery' && (
            <GalleryTab
              images={data.images}
              categories={data.categories}
              onChange={(images) => setData((prev) => ({ ...prev, images }))}
            />
          )}
          {activeTab === 'categories' && (
            <CategoriesTab
              categories={data.categories}
              onChange={(categories) => setData((prev) => ({ ...prev, categories }))}
            />
          )}
          {activeTab === 'achievements' && (
            <AchievementsTab
              achievements={data.achievements}
              onChange={(achievements) => setData((prev) => ({ ...prev, achievements }))}
            />
          )}
          {activeTab === 'fun' && (
            <FunCornerTab
              funContents={data.funContents}
              onChange={(funContents) => setData((prev) => ({ ...prev, funContents }))}
            />
          )}
          {activeTab === 'social' && (
            <SocialLinksTab
              socialLinks={data.socialLinks}
              onChange={(socialLinks) => setData((prev) => ({ ...prev, socialLinks }))}
            />
          )}
          {activeTab === 'messages' && (
            <MessagesTab
              messages={data.messages}
              onChange={(messages) => setData((prev) => ({ ...prev, messages }))}
            />
          )}
        </>
      )}
    </AdminLayout>
  )
}
