import { useState, useRef } from 'react'

const MOCK_PROFILE = {
  id: 'TM-8472-RAJU',
  name: 'Rajib Razu',
  phone: '+880 1712 345678',
  location: 'Mirpur, Dhaka',
}

const MOCK_SUBMISSIONS = [
  { from: 'Mirpur 10',    to: 'Farmgate',    fare: 30, distance: '5.2 km', date: 'Today, 2:30 PM' },
  { from: 'Dhanmondi 27', to: 'Shahbag',     fare: 20, distance: '3.1 km', date: 'Yesterday, 11:00 AM' },
  { from: 'Gulshan 2',    to: 'Banani',      fare: 15, distance: '2.4 km', date: '3 days ago' },
  { from: 'Mohammadpur',  to: 'Azimpur',     fare: 25, distance: '4.8 km', date: '5 days ago' },
]

/* ── Primitives ────────────────────────────────────────── */

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={(e) => { e.stopPropagation(); onChange(!checked) }}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ${
        checked ? 'bg-primary-500' : 'bg-border-strong'
      }`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
        checked ? 'translate-x-5' : 'translate-x-0'
      }`} />
      <span className="sr-only">{label}</span>
    </button>
  )
}

function ChevronIcon({ open }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      className={`text-text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function SectionLabel({ title }) {
  return <p className="text-xs font-semibold text-text-muted uppercase tracking-widest px-1">{title}</p>
}

/* ── Accordion ─────────────────────────────────────────── */

function Accordion({ title, badge, rightSlot, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-surface rounded-2xl border border-border overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{title}</span>
          {badge && (
            <span className="text-xs font-semibold text-primary-600 bg-primary-50 border border-primary-200 px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {rightSlot}
          <ChevronIcon open={open} />
        </div>
      </button>
      {open && <div className="border-t border-border">{children}</div>}
    </div>
  )
}

/* ── Settings Row ──────────────────────────────────────── */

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

/* ── Main Page ─────────────────────────────────────────── */

export default function ProfilePage() {
  const fileInputRef = useRef(null)

  // Profile state
  const [profile, setProfile]       = useState(MOCK_PROFILE)
  const [editForm, setEditForm]     = useState({ name: profile.name, phone: profile.phone, location: profile.location })
  const [isEditing, setIsEditing]   = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(null)

  // Notification state
  const [notifEnabled, setNotifEnabled] = useState(true)
  const [notifSettings, setNotifSettings] = useState({
    fareUpdates: true,
    priceAlerts: true,
    community: false,
  })

  // Permission state
  const [permissions, setPermissions] = useState({
    location: false,
    contacts: false,
    camera: false,
  })

  // Modals
  const [showLogoutModal, setShowLogoutModal]   = useState(false)
  const [showDeleteModal, setShowDeleteModal]   = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [loggedOut, setLoggedOut]               = useState(false)

  function handleAvatarChange(e) {
    const file = e.target.files[0]
    if (file) setAvatarPreview(URL.createObjectURL(file))
  }

  function handleSaveProfile() {
    setProfile((p) => ({ ...p, ...editForm }))
    setIsEditing(false)
  }

  function cancelEdit() {
    setEditForm({ name: profile.name, phone: profile.phone, location: profile.location })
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

  /* ── Logged-out screen ── */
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

      {/* ── 1. Profile Card ── */}
      <div className="bg-surface rounded-2xl border border-border overflow-hidden">

        {/* Avatar + identity */}
        <div className="flex items-center gap-4 px-4 pt-5 pb-4">
          <div className="relative shrink-0">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-primary-100 border-2 border-primary-200 overflow-hidden flex items-center justify-center cursor-pointer"
            >
              {avatarPreview
                ? <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
                : <span className="text-3xl">🛺</span>
              }
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-primary-600 text-white flex items-center justify-center shadow"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="text-base font-bold text-text-primary truncate">{profile.name}</p>
            <p className="text-xs font-mono text-text-muted bg-surface-raised border border-border px-2 py-0.5 rounded-full w-fit">
              {profile.id}
            </p>
          </div>
        </div>

        {/* Info fields */}
        {isEditing ? (
          <div className="border-t border-border px-4 py-4 flex flex-col gap-3">
            {[
              { key: 'name',     label: 'Full Name',    type: 'text', placeholder: 'Your name' },
              { key: 'phone',    label: 'Phone Number', type: 'tel',  placeholder: '+880 ...' },
              { key: 'location', label: 'Location',     type: 'text', placeholder: 'Area, City' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-text-muted">{label}</label>
                <input
                  type={type}
                  value={editForm[key]}
                  placeholder={placeholder}
                  onChange={(e) => setEditForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="bg-surface-raised border border-border rounded-xl px-4 py-2.5 text-sm text-text-primary outline-none focus:border-primary-400"
                />
              </div>
            ))}
            <div className="flex gap-2 mt-1">
              <button onClick={cancelEdit} className="flex-1 bg-surface border border-border text-text-secondary font-semibold py-2.5 rounded-xl text-sm">
                Cancel
              </button>
              <button onClick={handleSaveProfile} className="flex-1 bg-primary-600 text-white font-semibold py-2.5 rounded-xl text-sm">
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-border divide-y divide-border">
            <div className="flex items-center gap-3 px-4 py-3">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted shrink-0">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.55 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <p className="text-sm text-text-primary">{profile.phone}</p>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <p className="text-sm text-text-primary">{profile.location}</p>
            </div>
          </div>
        )}

        {/* Card actions */}
        {!isEditing && (
          <div className="border-t border-border flex divide-x divide-border">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 py-3 text-sm font-semibold text-primary-600 hover:bg-surface-raised transition-colors"
            >
              Edit Profile
            </button>
            <button
              onClick={() => { setDeleteConfirmText(''); setShowDeleteModal(true) }}
              className="flex-1 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
            >
              Delete Account
            </button>
          </div>
        )}
      </div>

      {/* ── Stats strip ── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: MOCK_SUBMISSIONS.length, label: 'Submitted' },
          { value: '112',                  label: 'Helped' },
          { value: '৳22',                  label: 'Avg Fare' },
        ].map(({ value, label }) => (
          <div key={label} className="bg-surface rounded-2xl border border-border px-3 py-3 flex flex-col items-center gap-0.5">
            <p className="text-lg font-bold text-primary-600">{value}</p>
            <p className="text-xs text-text-muted">{label}</p>
          </div>
        ))}
      </div>

      {/* ── 2. My Submissions accordion ── */}
      <div className="flex flex-col gap-3">
        <SectionLabel title="Activity" />
        <Accordion title="My Submissions" badge={MOCK_SUBMISSIONS.length}>
          <div className="divide-y divide-border">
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
        </Accordion>
      </div>

      {/* ── 3. Notifications accordion ── */}
      <div className="flex flex-col gap-3">
        <SectionLabel title="Preferences" />
        <Accordion
          title="Notifications"
          rightSlot={
            <Toggle
              checked={notifEnabled}
              onChange={setNotifEnabled}
              label="Notifications master toggle"
            />
          }
        >
          <div className={`divide-y divide-border transition-opacity ${notifEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
            {[
              { key: 'fareUpdates', label: 'Fare Updates',    desc: "When routes you've used change" },
              { key: 'priceAlerts', label: 'Price Alerts',    desc: 'When fare averages drop significantly' },
              { key: 'community',   label: 'Community',       desc: 'New routes and milestones' },
            ].map(({ key, label, desc }) => (
              <SettingRow key={key} label={label} description={desc}>
                <Toggle
                  checked={notifSettings[key]}
                  onChange={(v) => setNotifSettings((n) => ({ ...n, [key]: v }))}
                  label={label}
                />
              </SettingRow>
            ))}
          </div>
        </Accordion>
      </div>

      {/* ── 4. App Permissions accordion ── */}
      <div className="flex flex-col gap-3">
        <SectionLabel title="Permissions" />
        <Accordion title="App Permissions">
          <div className="divide-y divide-border">
            {[
              { key: 'location', label: 'Location',        desc: 'For accurate route detection' },
              { key: 'contacts', label: 'Contacts',        desc: 'Invite friends to submit fares' },
              { key: 'camera',   label: 'Camera & Photos', desc: 'Upload your profile picture' },
            ].map(({ key, label, desc }) => (
              <SettingRow key={key} label={label} description={desc}>
                <Toggle
                  checked={permissions[key]}
                  onChange={(v) => setPermissions((p) => ({ ...p, [key]: v }))}
                  label={label}
                />
              </SettingRow>
            ))}
          </div>
        </Accordion>
      </div>

      {/* ── 5. Log Out ── */}
      <button
        onClick={() => setShowLogoutModal(true)}
        className="w-full flex items-center justify-center gap-2 bg-surface border border-border rounded-2xl py-3.5 text-sm font-semibold text-text-secondary hover:bg-surface-raised transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Log Out
      </button>

      {/* ── Log Out Modal ── */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowLogoutModal(false)}>
          <div className="bg-surface rounded-2xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 pt-5 pb-4">
              <p className="text-base font-bold text-text-primary">Log out?</p>
              <p className="text-sm text-text-secondary mt-1">You'll need to sign back in to access your submissions and profile.</p>
            </div>
            <div className="border-t border-border divide-y divide-border">
              <button onClick={handleLogout} className="w-full py-3.5 text-sm font-semibold text-primary-600">Log Out</button>
              <button onClick={() => setShowLogoutModal(false)} className="w-full py-3.5 text-sm text-text-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Account Modal ── */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowDeleteModal(false)}>
          <div className="bg-surface rounded-2xl w-full flex flex-col gap-4 p-5" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-base font-bold text-red-600">Delete Account</p>
              <p className="text-sm text-text-secondary mt-1">
                Permanently deletes your account and all {MOCK_SUBMISSIONS.length} fare submissions. This <strong>cannot be undone</strong>.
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
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 bg-surface border border-border text-text-secondary font-semibold py-2.5 rounded-xl text-sm">
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE'}
                className={`flex-1 font-semibold py-2.5 rounded-xl text-sm transition-colors ${
                  deleteConfirmText === 'DELETE' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-300 cursor-not-allowed'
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
