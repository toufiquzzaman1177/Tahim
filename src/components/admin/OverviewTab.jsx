import { Award, FolderKanban, Image as ImageIcon, Mail, Share2, Smile, UserCheck } from 'lucide-react'

export default function OverviewTab({ data, onNavigate }) {
  const unreadMessages = (data.messages || []).filter((m) => !m.is_read).length

  const stats = [
    {
      label: 'Gallery Images',
      value: data.images?.length || 0,
      icon: ImageIcon,
      tab: 'gallery',
      hint: `${(data.images || []).filter((i) => i.is_published).length} published`,
    },
    {
      label: 'Categories',
      value: data.categories?.length || 0,
      icon: FolderKanban,
      tab: 'categories',
      hint: 'Gallery organization',
    },
    {
      label: 'Achievements',
      value: data.achievements?.length || 0,
      icon: Award,
      tab: 'achievements',
      hint: 'Real milestones only',
    },
    {
      label: 'Fun Notes',
      value: data.funContents?.length || 0,
      icon: Smile,
      tab: 'fun',
      hint: 'Fun Corner items',
    },
    {
      label: 'Social Links',
      value: data.socialLinks?.length || 0,
      icon: Share2,
      tab: 'social',
      hint: 'Public profile links',
    },
    {
      label: 'Messages',
      value: data.messages?.length || 0,
      icon: Mail,
      tab: 'messages',
      hint: `${unreadMessages} unread`,
    },
  ]

  const recentMessages = (data.messages || []).slice(0, 4)

  return (
    <div className="space-y-8">
      <div className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center rounded-full border border-sky-border bg-sky-soft px-3 py-1 text-xs font-semibold text-navy-800">
            Admin Overview
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-navy-950">
            Welcome back to Tahim&apos;s Portfolio HQ
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Manage profile details, photos, categories, achievements, fun notes, social links, and
            visitor messages from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          <UserCheck className="h-4 w-4" />
          Edit Profile &amp; Photo
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.tab)}
              className="card-surface card-surface-hover flex items-center justify-between rounded-2xl p-5 text-left"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-1 text-3xl font-extrabold text-navy-950">{stat.value}</p>
                <p className="mt-1 text-xs text-slate-500">{stat.hint}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-border bg-sky-soft text-navy-800">
                <Icon className="h-5 w-5" />
              </div>
            </button>
          )
        })}
      </div>

      <div className="card-surface rounded-2xl p-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-base font-bold text-navy-950">Recent Contact Messages</h3>
            <p className="text-xs text-slate-500">Latest notes submitted from the public page</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('messages')}
            className="text-xs font-semibold text-navy-800 hover:underline"
          >
            View All
          </button>
        </div>

        {recentMessages.length === 0 ? (
          <p className="py-6 text-sm text-slate-500">No messages received yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-navy-950">{msg.sender_name}</span>
                    {!msg.is_read && (
                      <span className="rounded-full bg-sky-tint px-2 py-0.5 text-[11px] font-bold text-navy-900">
                        New
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-600">
                    {msg.subject ? `${msg.subject} — ` : ''}
                    {msg.message}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {new Date(msg.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
