import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { SignOut, Camera, MapPin, Phone, CaretDown, PlusCircle } from '@phosphor-icons/react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'

const MOCK_PROFILE = {
  id: 'TM-8472-RAJU',
  name: 'Rajib Raju',
  phone: '+880 1712 345678',
  location: 'Mirpur, Dhaka',
}

const MOCK_SUBMISSIONS = [
  { from: 'Mirpur 10',    to: 'Farmgate', fare: 30, distance: '5.2 km', date: 'Today, 2:30 PM'       },
  { from: 'Dhanmondi 27', to: 'Shahbag',  fare: 20, distance: '3.1 km', date: 'Yesterday, 11:00 AM'  },
  { from: 'Gulshan 2',    to: 'Banani',   fare: 15, distance: '2.4 km', date: '3 days ago'            },
  { from: 'Mohammadpur',  to: 'Azimpur',  fare: 25, distance: '4.8 km', date: '5 days ago'            },
]

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={(e) => { e.stopPropagation(); onChange(!checked) }}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ${checked ? 'bg-primary-500' : 'bg-gray-200'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      <span className="sr-only">{label}</span>
    </button>
  )
}

function Accordion({ title, badge, rightSlot, children }) {
  const [open, setOpen] = useState(false)
  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">{title}</span>
          {badge && <Badge variant="primary">{badge}</Badge>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {rightSlot}
          <CaretDown size={16} className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {open && <div className="border-t border-gray-100">{children}</div>}
    </Card>
  )
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div className="flex flex-col gap-0.5 min-w-0">
        <p className="text-sm font-medium text-gray-800">{label}</p>
        {description && <p className="text-xs text-gray-400">{description}</p>}
      </div>
      {children}
    </div>
  )
}

export default function ProfilePage() {
  const fileInputRef = useRef(null)

  const [profile, setProfile]             = useState(MOCK_PROFILE)
  const [editForm, setEditForm]           = useState({ name: profile.name, phone: profile.phone, location: profile.location })
  const [isEditing, setIsEditing]         = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(null)

  const [notifEnabled, setNotifEnabled]   = useState(true)
  const [notifSettings, setNotifSettings] = useState({ fareUpdates: true, priceAlerts: true, community: false })
  const [permissions, setPermissions]     = useState({ location: false, contacts: false, camera: false })

  const [showLogoutModal, setShowLogoutModal]     = useState(false)
  const [showDeleteModal, setShowDeleteModal]     = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [loggedOut, setLoggedOut]                 = useState(false)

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

  if (loggedOut) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-white border border-gray-100 shadow-card flex items-center justify-center text-3xl">👋</div>
        <p className="text-lg font-bold text-gray-900">You're signed out</p>
        <p className="text-sm text-gray-400">Thanks for using Teslamama</p>
        <button
          onClick={() => setLoggedOut(false)}
          className="mt-2 bg-primary-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
        >
          Sign back in
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 pb-4">

      {/* Header */}
      <div className="pt-1">
        <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-0.5">Account</p>
        <h1 className="text-2xl font-extrabold text-gray-900">Profile</h1>
      </div>

      {/* Profile Card */}
      <Card className="overflow-hidden">
        <div className="flex items-center gap-4 px-4 pt-5 pb-4">
          <div className="relative shrink-0">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-[72px] h-[72px] rounded-full bg-primary-50 border-2 border-primary-200 overflow-hidden flex items-center justify-center cursor-pointer"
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
              <Camera size={11} />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>

          <div className="flex flex-col gap-1 min-w-0">
            <p className="text-base font-bold text-gray-900 truncate">{profile.name}</p>
            <span className="text-xs font-mono text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full w-fit">
              {profile.id}
            </span>
          </div>
        </div>

        {isEditing ? (
          <div className="border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
            {[
              { key: 'name',     label: 'Full Name',    type: 'text', placeholder: 'Your name'   },
              { key: 'phone',    label: 'Phone Number', type: 'tel',  placeholder: '+880 ...'     },
              { key: 'location', label: 'Location',     type: 'text', placeholder: 'Area, City'   },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</label>
                <input
                  type={type}
                  value={editForm[key]}
                  placeholder={placeholder}
                  onChange={(e) => setEditForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                />
              </div>
            ))}
            <div className="flex gap-2 mt-1">
              <button onClick={cancelEdit} className="flex-1 bg-white border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">
                Cancel
              </button>
              <button onClick={handleSaveProfile} className="flex-1 bg-primary-600 text-white font-semibold py-2.5 rounded-xl text-sm">
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-gray-100 divide-y divide-gray-100">
            <div className="flex items-center gap-3 px-4 py-3">
              <Phone size={14} className="text-gray-400 shrink-0" />
              <p className="text-sm text-gray-700">{profile.phone}</p>
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <MapPin size={14} className="text-gray-400 shrink-0" />
              <p className="text-sm text-gray-700">{profile.location}</p>
            </div>
          </div>
        )}

        {!isEditing && (
          <div className="border-t border-gray-100 flex divide-x divide-gray-100">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 py-3 text-sm font-semibold text-primary-600 hover:bg-gray-50 transition-colors"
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
      </Card>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: MOCK_SUBMISSIONS.length, label: 'Submitted' },
          { value: '112',                   label: 'Helped'    },
          { value: '৳22',                   label: 'Avg Fare'  },
        ].map(({ value, label }) => (
          <Card key={label} className="px-3 py-4 flex flex-col items-center gap-0.5">
            <p className="text-lg font-extrabold text-primary-600">{value}</p>
            <p className="text-[11px] text-gray-400">{label}</p>
          </Card>
        ))}
      </div>

      {/* Contribute */}
      <Link to="/submit">
        <Card className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors">
          <div className="w-11 h-11 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
            <PlusCircle size={22} className="text-primary-600" weight="duotone" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[14px] font-bold text-gray-900 leading-tight">Add a fare</p>
            <p className="text-[12px] text-gray-400 font-medium mt-0.5">Help others know what to pay</p>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 shrink-0">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </Card>
      </Link>

      {/* My Submissions */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Activity</p>
        <Accordion title="My Submissions" badge={MOCK_SUBMISSIONS.length}>
          <div className="divide-y divide-gray-100">
            {MOCK_SUBMISSIONS.map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  <span className="w-px h-4 bg-gray-200" />
                  <span className="w-2 h-2 rounded-full border-2 border-primary-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{item.from} → {item.to}</p>
                  <p className="text-xs text-gray-400">{item.distance} · {item.date}</p>
                </div>
                <p className="text-sm font-bold text-primary-600 shrink-0">৳{item.fare}</p>
              </div>
            ))}
          </div>
        </Accordion>
      </div>

      {/* Notifications */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Preferences</p>
        <Accordion
          title="Notifications"
          rightSlot={<Toggle checked={notifEnabled} onChange={setNotifEnabled} label="Notifications" />}
        >
          <div className={`divide-y divide-gray-100 transition-opacity ${notifEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
            {[
              { key: 'fareUpdates', label: 'Fare Updates',  desc: "When routes you've used change"        },
              { key: 'priceAlerts', label: 'Price Alerts',  desc: 'When fare averages drop significantly'  },
              { key: 'community',   label: 'Community',     desc: 'New routes and milestones'              },
            ].map(({ key, label, desc }) => (
              <SettingRow key={key} label={label} description={desc}>
                <Toggle checked={notifSettings[key]} onChange={(v) => setNotifSettings((n) => ({ ...n, [key]: v }))} label={label} />
              </SettingRow>
            ))}
          </div>
        </Accordion>
      </div>

      {/* Permissions */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Permissions</p>
        <Accordion title="App Permissions">
          <div className="divide-y divide-gray-100">
            {[
              { key: 'location', label: 'Location',        desc: 'For accurate route detection'   },
              { key: 'contacts', label: 'Contacts',        desc: 'Invite friends to submit fares' },
              { key: 'camera',   label: 'Camera & Photos', desc: 'Upload your profile picture'    },
            ].map(({ key, label, desc }) => (
              <SettingRow key={key} label={label} description={desc}>
                <Toggle checked={permissions[key]} onChange={(v) => setPermissions((p) => ({ ...p, [key]: v }))} label={label} />
              </SettingRow>
            ))}
          </div>
        </Accordion>
      </div>

      {/* Log Out */}
      <button
        onClick={() => setShowLogoutModal(true)}
        className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-2xl py-3.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors shadow-card"
      >
        <SignOut size={16} />
        Log Out
      </button>

      {/* Log Out Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowLogoutModal(false)}>
          <div className="bg-white rounded-2xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 pt-5 pb-4">
              <p className="text-base font-bold text-gray-900">Log out?</p>
              <p className="text-sm text-gray-500 mt-1">You'll need to sign back in to access your submissions and profile.</p>
            </div>
            <div className="border-t border-gray-100 divide-y divide-gray-100">
              <button onClick={() => { setShowLogoutModal(false); setLoggedOut(true) }} className="w-full py-3.5 text-sm font-semibold text-primary-600">Log Out</button>
              <button onClick={() => setShowLogoutModal(false)} className="w-full py-3.5 text-sm text-gray-500">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50 p-4" onClick={() => setShowDeleteModal(false)}>
          <div className="bg-white rounded-2xl w-full flex flex-col gap-4 p-5" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-base font-bold text-red-600">Delete Account</p>
              <p className="text-sm text-gray-500 mt-1">
                Permanently deletes your account and all {MOCK_SUBMISSIONS.length} fare submissions. This <strong>cannot be undone</strong>.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Type DELETE to confirm</label>
              <input
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="DELETE"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-red-400 font-mono tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 bg-white border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">
                Cancel
              </button>
              <button
                onClick={() => { if (deleteConfirmText === 'DELETE') { setShowDeleteModal(false); setLoggedOut(true) } }}
                disabled={deleteConfirmText !== 'DELETE'}
                className={`flex-1 font-semibold py-2.5 rounded-xl text-sm transition-colors ${deleteConfirmText === 'DELETE' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-300 cursor-not-allowed'}`}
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
