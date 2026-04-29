import { useState, useRef } from 'react'

const MOCK_PROFILE = {
  id: 'TM-8472-RAJU',
  name: 'Rajib Razu',
  phone: '+880 1712 345678',
  location: 'Mirpur, Dhaka',
  avatar: null,
}

const MOCK_SUBMISSIONS = [
  { from: 'Mirpur 10', to: 'Farmgate', fare: 30, distance: '5.2 km', date: 'Today, 2:30 PM' },
  { from: 'Dhanmondi 27', to: 'Shahbag', fare: 20, distance: '3.1 km', date: 'Yesterday, 11:00 AM' },
  { from: 'Gulshan 2', to: 'Banani', fare: 15, distance: '2.4 km', date: '3 days ago' },
  { from: 'Mohammadpur', to: 'Azimpur', fare: 25, distance: '4.8 km', date: '5 days ago' },
]

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ${
        checked ? 'bg-primary-500' : 'bg-border-strong'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
      <span className="sr-only">{label}</span>
    </button>
  )
}

function SectionHeader({ title }) {
  return (
    <p className="text-xs font-semibold text-text-muted uppercase tracking-widest px-1">{title}</p>
  )
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div className="flex flex-col gap-0.5 min-w-0">
        <p className="text-sm font-medium text-text-primary">{label}</p>
        {description && <p className="text-xs text-text-muted">{description}</p>}
      </div>
      {children}
    </div>
  )
}

export default function ProfilePage() {
  const fileInputRef = useRef(null)

  const [profile, setProfile] = useState(MOCK_PROFILE)
  const [editForm, setEditForm] = useState({ name: profile.name, phone: profile.phone, location: profile.location })
  const [isEditing, setIsEditing] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(null)

  const [notifications, setNotifications] = useState({
    push: true,
    fareUpdates: true,
    community: false,
    priceAlerts: true,
  })

  const [permissions, setPermissions] = useState({
    location: false,
    contacts: false,
    camera: false,
  })

  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [loggedOut, setLoggedOut] = useState(false)

  function handleAvatarChange(e) {
    const file = e.target.files[0]
    if (file) setAvatarPreview(URL.createObjectURL(file))
  }

  function handleSaveProfile() {
    setProfile((p) => ({ ...p, ...editForm }))
    setIsEditing(false)
  }

  function handleLogout() {
    setShowLogoutModal(false)
    setLoggedOut(true)
  }

  function handleDeleteAccount() {
    if (deleteConfirmText === 'DELETE') {
      setShowDeleteModal(false)
      setLoggedOut(true)
    }
  }

  if (loggedOut) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center text-3xl">👋</div>
        <p className="text-lg font-bold text-text-primary">You're signed out</p>
        <p className="text-sm text-text-muted">Thanks for using Teslamama</p>
        <button
          onClick={() => setLoggedOut(false)}
          className="mt-2 bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
        >
          Sign back in
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 pb-4">

      {/* ── Profile Header ── */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="relative">
          <div
            className="w-24 h-24 rounded-full bg-primary-100 border-2 border-primary-200 overflow-hidden flex items-center justify-center cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            {avatarPreview
              ? <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
              : <span className="text-4xl">🛺</span>
            }
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center shadow"
            title="Upload photo"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        </div>

        {isEditing ? (
          <div className="w-full flex flex-col gap-3 mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-text-muted px-1">Full Name</label>
              <input
                value={editForm.name}
                onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-text-muted px-1">Phone Number</label>
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
                className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-text-muted px-1">Location</label>
              <input
                value={editForm.location}
                onChange={(e) => setEditForm((f) => ({ ...f, location: e.target.value }))}
                className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
              />
            </div>
            <div className="flex gap-2 mt-1">
              <button
                onClick={() => { setIsEditing(false); setEditForm({ name: profile.name, phone: profile.phone, location: profile.location }) }}
                className="flex-1 bg-surface border border-border text-text-secondary font-semibold py-2.5 rounded-xl text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 bg-primary-600 text-white font-semibold py-2.5 rounded-xl text-sm"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-xl font-bold text-text-primary">{profile.name}</p>
            <p className="text-xs font-mono text-text-muted bg-surface-raised border border-border px-2.5 py-1 rounded-full">{profile.id}</p>
            <p className="text-sm text-text-secondary mt-0.5">{profile.phone}</p>
            <p className="text-xs text-text-muted">{profile.location}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="mt-2 text-xs font-semibold text-primary-600 bg-primary-50 border border-primary-200 px-4 py-1.5 rounded-full"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>

      {/* ── Contribution Stats ── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: MOCK_SUBMISSIONS.length, label: 'Submitted' },
          { value: '112', label: 'Helped' },
          { value: '৳22', label: 'Avg Fare' },
        ].map(({ value, label }) => (
          <div key={label} className="bg-surface rounded-2xl border border-border px-3 py-3 flex flex-col items-center gap-0.5">
            <p className="text-lg font-bold text-primary-600">{value}</p>
            <p className="text-xs text-text-muted">{label}</p>
          </div>
        ))}
      </div>

      {/* ── My Submissions ── */}
      <div className="flex flex-col gap-3">
        <SectionHeader title="My Submissions" />
        <div className="bg-surface rounded-2xl border border-border divide-y divide-border overflow-hidden">
          {MOCK_SUBMISSIONS.map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                <span className="w-px h-4 bg-border" />
                <span className="w-2 h-2 rounded-full border-2 border-primary-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{item.from} → {item.to}</p>
                <p className="text-xs text-text-muted">{item.distance} · {item.date}</p>
              </div>
              <p className="text-sm font-bold text-primary-600 shrink-0">৳{item.fare}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Notifications ── */}
      <div className="flex flex-col gap-3">
        <SectionHeader title="Notifications" />
        <div className="bg-surface rounded-2xl border border-border divide-y divide-border overflow-hidden">
          <SettingRow label="Push Notifications" description="Get alerts on your device">
            <Toggle checked={notifications.push} onChange={(v) => setNotifications((n) => ({ ...n, push: v }))} label="Push Notifications" />
          </SettingRow>
          <SettingRow label="Fare Updates" description="When routes you've used change">
            <Toggle checked={notifications.fareUpdates} onChange={(v) => setNotifications((n) => ({ ...n, fareUpdates: v }))} label="Fare Updates" />
          </SettingRow>
          <SettingRow label="Price Alerts" description="When fare averages drop significantly">
            <Toggle checked={notifications.priceAlerts} onChange={(v) => setNotifications((n) => ({ ...n, priceAlerts: v }))} label="Price Alerts" />
          </SettingRow>
          <SettingRow label="Community Updates" description="New routes and milestones">
            <Toggle checked={notifications.community} onChange={(v) => setNotifications((n) => ({ ...n, community: v }))} label="Community Updates" />
          </SettingRow>
        </div>
      </div>

      {/* ── Permissions ── */}
      <div className="flex flex-col gap-3">
        <SectionHeader title="App Permissions" />
        <div className="bg-surface rounded-2xl border border-border divide-y divide-border overflow-hidden">
          <SettingRow label="Location" description="For accurate route detection and fare lookup">
            <Toggle checked={permissions.location} onChange={(v) => setPermissions((p) => ({ ...p, location: v }))} label="Location" />
          </SettingRow>
          <SettingRow label="Contacts" description="Invite friends to submit fares">
            <Toggle checked={permissions.contacts} onChange={(v) => setPermissions((p) => ({ ...p, contacts: v }))} label="Contacts" />
          </SettingRow>
          <SettingRow label="Camera & Photos" description="Upload your profile picture">
            <Toggle checked={permissions.camera} onChange={(v) => setPermissions((p) => ({ ...p, camera: v }))} label="Camera" />
          </SettingRow>
        </div>
      </div>

      {/* ── Account ── */}
      <div className="flex flex-col gap-3">
        <SectionHeader title="Account" />
        <div className="bg-surface rounded-2xl border border-border divide-y divide-border overflow-hidden">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-surface-raised transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted shrink-0">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span className="text-sm font-medium text-text-primary">Log Out</span>
          </button>
          <button
            onClick={() => { setDeleteConfirmText(''); setShowDeleteModal(true) }}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-red-50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 shrink-0">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            <span className="text-sm font-medium text-red-500">Delete Account</span>
          </button>
        </div>
      </div>

      {/* ── Log Out Modal ── */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowLogoutModal(false)}>
          <div className="bg-surface rounded-2xl w-full flex flex-col gap-1 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 pt-5 pb-4 flex flex-col gap-1">
              <p className="text-base font-bold text-text-primary">Log out?</p>
              <p className="text-sm text-text-secondary">You'll need to sign back in to access your submissions and profile.</p>
            </div>
            <div className="border-t border-border divide-y divide-border">
              <button onClick={handleLogout} className="w-full py-3.5 text-sm font-semibold text-primary-600">
                Log Out
              </button>
              <button onClick={() => setShowLogoutModal(false)} className="w-full py-3.5 text-sm text-text-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Account Modal ── */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowDeleteModal(false)}>
          <div className="bg-surface rounded-2xl w-full flex flex-col gap-4 p-5 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col gap-1.5">
              <p className="text-base font-bold text-red-600">Delete Account</p>
              <p className="text-sm text-text-secondary">
                This will permanently delete your account and all {MOCK_SUBMISSIONS.length} fare submissions.
                This action <strong>cannot be undone</strong>.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-muted">Type DELETE to confirm</label>
              <input
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="DELETE"
                className="bg-surface-raised border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-red-400 font-mono tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-surface border border-border text-text-secondary font-semibold py-2.5 rounded-xl text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE'}
                className={`flex-1 font-semibold py-2.5 rounded-xl text-sm transition-colors ${
                  deleteConfirmText === 'DELETE'
                    ? 'bg-red-500 text-white'
                    : 'bg-red-100 text-red-300 cursor-not-allowed'
                }`}
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
