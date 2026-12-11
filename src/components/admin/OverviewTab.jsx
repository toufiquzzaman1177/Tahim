import { Award, FolderKanban, Image as ImageIcon, Mail, Share2, Smile, UserCheck } from 'lucide-react'

export default function OverviewTab({ data, onNavigate }) {
  const unreadMessages = (data.messages || []).filter((m) => !m.is_read).length

  const stats = [
    {
      label: 'গ্যালারি ছবি',
      value: data.images?.length || 0,
      icon: ImageIcon,
      tab: 'gallery',
      hint: `${(data.images || []).filter((i) => i.is_published).length}টি প্রকাশিত`,
    },
    {
      label: 'ক্যাটাগরি',
      value: data.categories?.length || 0,
      icon: FolderKanban,
      tab: 'categories',
      hint: 'গ্যালারি সাজানো',
    },
    {
      label: 'অর্জন',
      value: data.achievements?.length || 0,
      icon: Award,
      tab: 'achievements',
      hint: 'শুধু আসল মাইলফলক',
    },
    {
      label: 'মজার কর্নার',
      value: data.funContents?.length || 0,
      icon: Smile,
      tab: 'fun',
      hint: 'মজার উক্তি ও নোট',
    },
    {
      label: 'সোশ্যাল লিংক',
      value: data.socialLinks?.length || 0,
      icon: Share2,
      tab: 'social',
      hint: 'পাবলিক প্রোফাইল লিংক',
    },
    {
      label: 'মেসেজ',
      value: data.messages?.length || 0,
      icon: Mail,
      tab: 'messages',
      hint: `${unreadMessages}টি পড়া হয়নি`,
    },
  ]

  const recentMessages = (data.messages || []).slice(0, 4)

  return (
    <div className="space-y-8">
      <div className="card-surface flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center rounded-full border border-sky-border bg-sky-soft px-3 py-1 text-xs font-semibold text-navy-800">
            অ্যাডমিন ওভারভিউ
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-navy-950">
            তাহিমের পোর্টফোলিও কন্ট্রোল রুমে স্বাগতম 🚀
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            এখান থেকেই প্রোফাইলের তথ্য, ছবি, ক্যাটাগরি, অর্জন, মজার কর্নার, সোশ্যাল লিংক এবং
            ভিজিটরদের মেসেজ সহজেই ম্যানেজ করতে পারবেন।
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          <UserCheck className="h-4 w-4" />
          প্রোফাইল ও ছবি এডিট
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
                <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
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
            <h3 className="text-base font-bold text-navy-950">সাম্প্রতিক মেসেজ ✉️</h3>
            <p className="text-xs text-slate-500">যোগাযোগ ফর্ম থেকে আসা সর্বশেষ বার্তা</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('messages')}
            className="text-xs font-semibold text-navy-800 hover:underline"
          >
            সব দেখুন
          </button>
        </div>

        {recentMessages.length === 0 ? (
          <p className="py-6 text-sm text-slate-500">এখনো কোনো মেসেজ আসেনি।</p>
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
                        নতুন
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-600">
                    {msg.subject ? `${msg.subject} — ` : ''}
                    {msg.message}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {new Date(msg.created_at).toLocaleDateString('bn-BD')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
