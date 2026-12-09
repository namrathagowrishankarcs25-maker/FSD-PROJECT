import GeminiAssistant from "./components/GeminiAssistant";
import { FormEvent, ReactNode, useEffect ,useMemo, useState } from "react"

type View = "login" | "dashboard" | "donate" | "request" | "ngo"
type IconName = "arrow" | "bell" | "box" | "check" | "chevron" | "clock" | "close" | "heart" | "home" | "image" | "location" | "logout" | "menu" | "plus" | "search" | "shield" | "truck" | "user" | "users"

const paths: Record<IconName, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  box: (
    <>
      <path d="m21 8-9 5-9-5 9-5 9 5Z" />
      <path d="m3 8 9 5 9-5v8l-9 5-9-5V8Z" />
      <path d="M12 13v8" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v11h14V10M9 21v-7h6v7" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 15-5-5L5 20" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M14 4h6v16h-6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 5h11v11H3zM14 9h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19a6 6 0 0 1 12 0" />
      <path d="M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 4 5" />
    </>
  ),
}

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName
  size?: number
  className?: string
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <button
      className="logo"
      onClick={() => undefined}
      aria-label="MedRelief home"
    >
      <span className={light ? "logo-mark light" : "logo-mark"}>
        <Icon name="heart" size={18} />
      </span>
      <span className={light ? "text-white" : ""}>
        Med<span>Relief</span>
      </span>
    </button>
  )
}

function UserIllustration() {
  return (
    <svg
      className="login-art"
      viewBox="0 0 620 430"
      role="img"
      aria-label="A volunteer helping a person with medical equipment"
    >
      <path
        d="M72 352c49-38 106-42 164-27 53 14 95 11 148-6 61-20 130-3 173 34v43H72Z"
        fill="#d9f3ec"
      />
      <circle cx="473" cy="84" r="42" fill="#fff" opacity=".5" />
      <path
        d="M116 86c33-25 85-24 109 10 16 22 12 60-9 78-32 28-105 17-122-23-10-23 2-50 22-65Z"
        fill="#fff"
        opacity=".38"
      />
      <path
        d="M428 164c-9-22 5-47 27-54 23-7 46 8 51 31 4 19-5 42-25 48-21 7-45-4-53-25Z"
        fill="#fac9a7"
      />
      <path
        d="M437 127c13-23 53-24 68 1 8 14 8 31 2 45l-13-36c-15 7-32 7-49 2l-10 31c-10-12-7-30 2-43Z"
        fill="#1d4050"
      />
      <path
        d="M417 206c8-20 28-32 51-32 29 0 49 18 54 45l10 99h-127Z"
        fill="#fff"
      />
      <path d="M444 184l24 31 22-31" fill="#7bd0bd" />
      <path d="M458 202h21v66h-21z" fill="#45b69b" />
      <path
        d="M410 220c-23 21-49 46-77 50"
        fill="none"
        stroke="#fac9a7"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="321" cy="272" r="12" fill="#fac9a7" />
      <path
        d="M425 318v70M503 318v70"
        fill="none"
        stroke="#244b63"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M411 388h32M490 388h32"
        stroke="#17394f"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle
        cx="233"
        cy="306"
        r="70"
        fill="none"
        stroke="#4e89b8"
        strokeWidth="12"
      />
      <circle cx="233" cy="306" r="8" fill="#4e89b8" />
      <path
        d="M231 306l-28-105h61M218 251h80l-19 62h-47"
        fill="none"
        stroke="#315c78"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M206 205c-8-20 4-43 25-48 21-5 42 9 47 30 4 18-6 37-24 43-20 7-41-5-48-25Z"
        fill="#9f6848"
      />
      <path
        d="M211 174c10-21 43-27 60-9 10 10 13 27 8 40-6-18-19-28-40-29-5 13-14 23-28 27-8-8-7-19 0-29Z"
        fill="#243d4a"
      />
      <path d="M205 228c34-12 68 6 79 38l10 28h-68Z" fill="#f6b84a" />
      <path
        d="M253 280h65"
        stroke="#9f6848"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M326 283l-5 17M313 283l-4 16"
        stroke="#9f6848"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M135 142c0-13 10-23 23-23s23 10 23 23c0 20-23 33-23 33s-23-13-23-33Z"
        fill="#fff"
      />
      <path
        d="m147 141 8 8 15-17"
        fill="none"
        stroke="#45b69b"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function NgoIllustration() {
  return (
    <svg
      className="login-art"
      viewBox="0 0 620 430"
      role="img"
      aria-label="NGO staff coordinating medical support deliveries"
    >
      <path
        d="M59 357c58-40 115-45 176-27 58 17 106 5 158-10 64-19 127-1 170 36v39H59Z"
        fill="#d8f1e9"
      />
      <rect x="82" y="77" width="242" height="202" rx="22" fill="#fff" />
      <path
        d="M108 112h86M108 137h154"
        stroke="#d8e7ee"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M110 231c23-33 45-46 69-39 30 9 43-51 72-36 18 9 24 40 42 37"
        fill="none"
        stroke="#59bfa4"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle cx="179" cy="192" r="8" fill="#2477a6" />
      <circle cx="251" cy="156" r="8" fill="#2477a6" />
      <rect x="105" y="244" width="47" height="12" rx="6" fill="#b8d8e7" />
      <rect x="162" y="226" width="47" height="30" rx="6" fill="#76c9b3" />
      <rect x="219" y="207" width="47" height="49" rx="6" fill="#4a9bc2" />
      <path
        d="M448 139c0-27 21-48 48-48s48 21 48 48-48 66-48 66-48-39-48-66Z"
        fill="#fff"
      />
      <circle cx="496" cy="138" r="19" fill="#65c4ad" />
      <path
        d="M496 127v22M485 138h22"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M333 248c8-23 29-38 55-38 31 0 55 21 60 51l8 67H321Z"
        fill="#fff"
      />
      <circle cx="389" cy="175" r="38" fill="#d18a61" />
      <path
        d="M354 178c-4-35 16-61 46-57 25 3 42 27 36 55-10-18-25-29-48-29-5 16-16 27-34 31Z"
        fill="#213f4d"
      />
      <path d="M356 223l33 33 33-33" fill="#4a9bc2" />
      <path d="m388 256 14 17-13 39-14-39Z" fill="#23739d" />
      <path
        d="M343 263c-26 13-49 34-62 58"
        fill="none"
        stroke="#d18a61"
        strokeWidth="17"
        strokeLinecap="round"
      />
      <path
        d="M283 320l-15 13M281 309l-20 8"
        stroke="#d18a61"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M345 326v63M429 326v63"
        stroke="#264b62"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M330 389h32M416 389h32"
        stroke="#17394f"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <g transform="translate(478 286)">
        <rect width="82" height="61" rx="12" fill="#f6b84a" />
        <path
          d="M26 30h30M41 15v30"
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M458 273c19 9 32 21 42 39"
        fill="none"
        stroke="#d18a61"
        strokeWidth="16"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Login({ onLogin }: { onLogin: (user: any) => void }) {
  const [isNgo, setIsNgo] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isRegister, setIsRegister] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [ngoCode, setNgoCode] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const submit = async (e: FormEvent) => {
  e.preventDefault()
  setError("")
  setLoading(true)
        if (isRegister) {
      try {
        const response = await fetch("http://localhost:5000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            password,
            role: "community",
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          setError(data.message || "Registration failed")
          return
        }

        setIsRegister(false)
        setName("")
        setEmail("")
        setPassword("")
        setError("Account created successfully! Please log in.")
        return
      } catch (error) {
        setError("Cannot connect to the server.")
        return
      } finally {
        setLoading(false)
      }
    }
  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  email,
  password,
  role: isNgo ? "ngo" : "community",
  ngoCode: isNgo ? ngoCode : "",
}),
    })

    const data = await response.json()

    if (!response.ok) {
      setError(data.message || "Login failed")
      return
    }

    console.log("LOGIN RESPONSE:", data);
console.log("LOGIN USER ROLE:", data.user?.role);

onLogin(data.user);
  } catch (error) {
    setError("Cannot connect to the server. Check whether your backend is running.")
  } finally {
    setLoading(false)
  }
}
  return (
    <main className="login-page">
      <section className={`login-visual ${isNgo ? "ngo-visual" : ""}`}>
        <div className="visual-top">
          <Logo light />
        </div>
        <div className="visual-copy">
          <span className="eyebrow light">
            {isNgo ? "Trusted operations network" : "Care that keeps moving"}
          </span>
          <h1>
            {isNgo
              ? "Coordinate care, from one place."
              : "Give equipment. Restore independence."}
          </h1>
          <p>
            {isNgo
              ? "Verify requests, manage inventory, and mobilize volunteers across your region."
              : "A trusted community exchange connecting medical equipment with people who need it most."}
          </p>
        </div>
        {isNgo ? <NgoIllustration /> : <UserIllustration />}
        <div className="impact-pill">
          <Icon name={isNgo ? "shield" : "heart"} size={18} />
          <span>
            <strong>{isNgo ? "128" : "12,480+"}</strong>
            {isNgo ? " verified partners" : " lives supported"}
          </span>
        </div>
      </section>

      <section className="login-panel">
        <div className="mobile-logo">
          <Logo />
        </div>
        <div className="login-card">
          <div className="role-switch" aria-label="Choose login type">
            <button
              className={!isNgo ? "active" : ""}
              onClick={() => setIsNgo(false)}
            >
              Community
            </button>
            <button
              className={isNgo ? "active" : ""}
              onClick={() => setIsNgo(true)}
            >
              NGO Staff
            </button>
          </div>
          <div className="login-heading">
            <span className={`login-icon ${isNgo ? "green" : ""}`}>
              <Icon name={isNgo ? "shield" : "user"} size={23} />
            </span>
            <div>
              <h2>{isNgo ? "NGO Portal Login" : "Welcome back"}</h2>
              <p>
                {isNgo
                  ? "Secure access for verified organizations"
                  : "Sign in to continue making a difference"}
              </p>
            </div>
          </div>
          <form onSubmit={submit}>
            {isRegister && (
  <label>
    Full Name
    <div className="input-wrap">
      <Icon name="user" size={18} />
      <input
        required
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your full name"
      />
    </div>
  </label>
)}
            {isNgo && (
              <label>
                Organization ID
                <div className="input-wrap">
                  <Icon name="shield" size={18} />
                  <input required placeholder="e.g. NGO-MR-0248" />
                </div>
              </label>
            )}
            <label>
              {isNgo ? "Staff email" : "Email address"}
              <div className="input-wrap">
                <Icon name={isNgo ? "user" : "user"} size={18} />
                <input
  required
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder={
    isNgo ? "name@organization.org" : "you@example.com"
  }
/>
              </div>
            </label>
            <label>
              Password
              <div className="input-wrap">
                <Icon name="shield" size={18} />
                <input
  required
  type={showPassword ? "text" : "password"}
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Enter your password"
/>
                <button
                  type="button"
                  className="text-action"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            {isNgo && (
  <label>
    7-Character Secret Authorization Code
    <div className="code-input">
      <input
        required
        type="text"
        maxLength={7}
        minLength={7}
        pattern="[A-Za-z0-9]{7}"
        placeholder="-------"
        value={ngoCode}
        onChange={(e) => setNgoCode(e.target.value)}
      />
    </div>

    <small>
      <Icon name="shield" size={13} /> Authorized NGO staff only
    </small>
  </label>
)}


            {error && <p className="error-message">{error}</p>}
            <div className="form-meta">
              <label className="check">
                <input type="checkbox" /> Keep me signed in
              </label>
              <button type="button">Forgot password?</button>
            </div>
            <button
  className="primary full"
  type="submit"
  disabled={loading}
>
  {loading
    ? "Please wait..."
    : isNgo
      ? "Access NGO portal"
      : "Sign in securely"}
  {!loading && <Icon name="arrow" size={18} />}
</button>
          </form>
          {!isNgo && (
            <>
              <div className="divider">
                <span>or continue with</span>
              </div>
              <div className="socials">
                <button>
                  <b>G</b> Google
                </button>
                <button>
                  <b className="apple">●</b> Apple
                </button>
              </div>
              <p className="signup">
  {isRegister ? "Already have an account?" : "New to MedRelief?"}
  <button
    type="button"
    onClick={() => {
      setIsRegister(!isRegister)
      setError("")
    }}
  >
    {isRegister ? "Login" : "Create an account"}
  </button>
</p>
            </>
          )}
          {isNgo && (
            <p className="support">
              Need portal access? <button>Contact MedRelief support</button>
            </p>
          )}
        </div>
        <div className="login-footer">
          <span>Privacy</span>
          <span>Safety center</span>
          <span>Help</span>
        </div>
      </section>
    </main>
  )
}

function EquipmentArt({
  type,
  title = "",
}: {
  type: string
  title?: string
}) {
  const name = `${title} ${type}`.toLowerCase()

  const imageMap: [string[], string][] = [
  [
    ["light wheelchair"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Blue_and_black_wheelchair.jpg",
  ],
  [
    ["wheelchair", "mobility chair"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Wheelchair.jpg",
  ],
  [
    ["oxygen concentrator", "oxygen machine"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Home_oxygen_concentrator.jpg",
  ],
  [
    ["hospital bed", "medical bed", "adjustable bed"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Hospital_bed_for_patients.jpg",
  ],
  [
    ["walker", "walking aid", "walking stick"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Medical_Walker.JPG",
  ],
  [
    ["crutch", "crutches"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Crutches.jpg",
  ],
  [
    ["nebulizer", "nebuliser"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Medical_Nebulizer.jpg",
  ],
  [
    ["bp monitor", "blood pressure monitor"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Blood_pressure_monitor.jpg",
  ],
  [
    ["pulse oximeter", "oximeter"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Pulse_Oximeter.jpg",
  ],
  [
    ["suction machine"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Suction_Machine.jpg",
  ],
  [
    ["commode chair"],
    "https://commons.wikimedia.org/wiki/Special:FilePath/Portable_commode_chair_(Pakistan)_(5601381776).jpg",
  ],
]

  const matchedImage = imageMap.find(([keywords]) =>
    keywords.some((word) => name.includes(word))
  )

  const image =
    matchedImage?.[1] ||
    "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&auto=format&fit=crop"

  return (
    <img
      src={image}
      alt={title || type}
      className="equipment-photo"
      loading="lazy"
    />
  )
}

function Header({
  onView,
  onLogout,
  ngo = false,
  user,
}: {
  onView: (v: View) => void
  onLogout: () => void
  ngo?: boolean
  user?: any
}) {
  const [open, setOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  return (
    <header className="app-header">
      <Logo />
      <nav className={open ? "open" : ""}>
        <button
          className="active"
          onClick={() => onView(ngo ? "ngo" : "dashboard")}
        >
          Dashboard
        </button>
        {!ngo && (
          <>
            <button onClick={() => onView("dashboard")}>Find equipment</button>
            <button onClick={() => onView("donate")}>Donate</button>
            <button onClick={() => onView("request")}>Requests</button>
          </>
        )}
        {ngo && (
          <>
            <button>Requests</button>
            <button>Inventory</button>
            <button>Logistics</button>
          </>
        )}
      </nav>
      <div className="header-actions">
        {showNotifications && (
  <div className="notification-popup">
    <h3>Notifications</h3>
    <p>You are all caught up!</p>
    <button onClick={() => setShowNotifications(false)}>
      Close
    </button>
  </div>
)}
        <button
  className="icon-button"
  aria-label="Notifications"
  onClick={() => setShowNotifications(!showNotifications)}
>
          <Icon name="bell" />
          <i />
        </button>
        <button className="profile" onClick={() => setOpen(!open)}>
          <span>
  {user?.name
    ?.split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U"}
</span>

<b>{ngo ? "Hope Network" : user?.name || "User"}</b>
          <Icon name="chevron" size={16} />
        </button>
        {open && (
  <div className="profile-menu">
    <button onClick={() => setOpen(false)}>
      <Icon name="user" size={16} />
      My Profile
    </button>

    <button onClick={onLogout}>
      <Icon name="logout" size={16} />
      Logout
    </button>
  </div>
)}
        <button className="menu-button" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  )
}

function Dashboard({
  user,
  onView,
  onLogout,
  selectedItem,
  onSelectItem,
}: {
  user: any
  onView: (v: View) => void
  onLogout: () => void
  selectedItem: any
  onSelectItem: (item: any) => void
}) {
  const [filter, setFilter] = useState("All equipment")
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState<"active" | "history">("active")
  const [saved, setSaved] = useState<number[]>([])
  const [activities, setActivities] = useState<any[]>([])
const [activityLoading, setActivityLoading] = useState(true)
const [activityError, setActivityError] = useState("")
  const [items, setItems] = useState<any[]>([])
const [loading, setLoading] = useState(true)
const [equipmentError, setEquipmentError] = useState("")
  useEffect(() => {
  const loadEquipment = async () => {
    try {
      setLoading(true)
      setEquipmentError("")

      const response = await fetch("http://localhost:5000/equipment")

      if (!response.ok) {
        throw new Error("Failed to fetch equipment")
      }

      const data = await response.json()

      setItems(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Error fetching equipment:", error)
      setEquipmentError("Unable to load equipment. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  loadEquipment()
}, [])

useEffect(() => {
  const loadMyActivity = async () => {
    if (!user?.email) {
      setActivities([])
      setActivityLoading(false)
      return
    }

    try {
      setActivityLoading(true)
      setActivityError("")

      const response = await fetch(
        `http://localhost:5000/my-activity?email=${encodeURIComponent(user.email)}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to load requests")
      }

      setActivities(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Requests loading error:", error)
      setActivityError("Unable to load your requests.")
    } finally {
      setActivityLoading(false)
    }
  }

  loadMyActivity()
}, [user?.email])

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (filter === "All equipment" || i.category === filter) &&
          i.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [items, filter, query],
  )
  const suggestions =
    query.length > 1
      ? items.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()))
      : []

  return (
    <div className="app-shell">
      <Header user={user} onView={onView} onLogout={onLogout} />
      <main>
        <section className="welcome">
          <div>
            <span className="eyebrow">Community dashboard</span>
            <h1>
  Good morning,{" "}
  {(
    user?.name?.trim() ||
    user?.email?.split("@")[0] ||
    "User"
  )
    .charAt(0)
    .toUpperCase() +
    (
      user?.name?.trim() ||
      user?.email?.split("@")[0] ||
      "User"
    ).slice(1)}
</h1>
            <p>Let’s help the right equipment reach the right person today.</p>
          </div>
          <div className="trust-badge">
            <Icon name="shield" />
            <span>
              <b>Verified member</b>Since March 2024
            </span>
          </div>
        </section>
        <section className="search-area">
          <div className="search-box">
            <Icon name="search" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search wheelchairs, oxygen equipment, beds..."
            />
            <button
  onClick={() => {
    setQuery(query.trim())
  }}
>
  Search
</button>
            {suggestions.length > 0 && (
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button key={s.id} onClick={() => setQuery(s.title)}>
                    <Icon name="search" size={15} />
                    {s.title}
                    <small>{s.category}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="filters">
            <span>Popular:</span>
            {[
  "All equipment",
  "Wheelchairs",
  "Oxygen Concentrators",
  "Hospital Beds",
  "Walking Aids",
  "Crutches",
  "Nebulizers",
  "Blood Pressure Monitors",
  "Pulse Oximeters",
  "Suction Machines",
  "Commode Chairs",
  "Patient Monitors",
  "IV Stands",
].map((f) => (
              <button
                className={filter === f ? "active" : ""}
                onClick={() => setFilter(f)}
                key={f}
              >
                {f}
              </button>
            ))}
          </div>
        </section>
        <section className="cta-grid">
          <button
            className="action-card donate"
            onClick={() => onView("donate")}
          >
            <span className="action-icon">
              <Icon name="plus" size={25} />
            </span>
            <span>
              <b>Donate Equipment</b>
              <small>Give unused equipment a second life</small>
            </span>
            <Icon name="arrow" />
          </button>
          <button
            className="action-card request"
            onClick={() => onView("request")}
          >
            <span className="action-icon">
              <Icon name="heart" size={25} />
            </span>
            <span>
              <b>Request Equipment</b>
              <small>Tell us what you or a loved one needs</small>
            </span>
            <Icon name="arrow" />
          </button>
        </section>
        <section className="dashboard-grid">
          <div className="catalog">
            <div className="section-title">
              <div>
                <h2>Equipment near you</h2>
                <p>Verified and ready to support someone new</p>
              </div>
              <button onClick={() => setFilter("All equipment")}>
  View all <Icon name="arrow" size={16} />
</button>
            </div>
            
<div className="item-grid">
  {loading ? (
    <div className="empty">
      Loading equipment...
    </div>
  ) : equipmentError ? (
    <div className="empty">
      {equipmentError}
    </div>
  ) : filtered.length > 0 ? (
    filtered.map((item) => (
      <article className="item-card" key={item.id}>
        <div className="item-image">
          <span className="condition">
            {item.item_condition}
          </span>

          <button
            className={
              saved.includes(item.id) ? "save active" : "save"
            }
            onClick={() =>
              setSaved((current) =>
                current.includes(item.id)
                  ? current.filter((id) => id !== item.id)
                  : [...current, item.id]
              )
            }
            aria-label="Save item"
          >
            <Icon name="heart" size={18} />
          </button>

          <EquipmentArt type={`${item.title} ${item.category}`} />
        </div>

        <div className="item-body">
          <span className="item-category">
            {item.category}
          </span>

          <h3>{item.title}</h3>
          <p>{item.description}</p>

          <div className="verified">
  <Icon name="shield" size={15} />
  <span>
    {item.status || "Availability not updated"}
  </span>
</div>

<div className="item-card-actions">
  <button
    type="button"
    onClick={() => onSelectItem(item)}
  >
    View details
    <Icon name="arrow" size={15} />
  </button>

  <button
    type="button"
    className="request-item"
    disabled={
      !String(item.status || "")
        .toLowerCase()
        .includes("available")
    }
    onClick={() => {
      onSelectItem(item)
      onView("request")
    }}
  >
    Request item
  </button>
</div>
        </div>
      </article>
    ))
  ) : (
    <div className="empty">
      <Icon name="box" size={30} />
      <h3>No equipment available</h3>
      <p>
        There are currently no equipment records matching your search.
      </p>
    </div>
  )}
</div>
          </div>  

        

<aside className="activity-card">
  <div className="panel-head">
    <div>
      <h3>My activity</h3>
      <p>Recent requests and donations</p>
    </div>
  </div>

  <div className="history-list">
    {activityLoading ? (
      <div className="activity-empty">
        <p>Loading your activity...</p>
      </div>
    ) : activityError ? (
      <div className="activity-empty">
        <p>{activityError}</p>
      </div>
    ) : activities.length > 0 ? (
      activities.map((activity) => (
        <div className="activity-entry" key={`${activity.activity_type}-${activity.record_id}`}>
          <div>
            <b>{activity.equipment_title || "Medical equipment"}</b>
            <p>
              {activity.activity_type} · {activity.status}
            </p>
            <small>
              {activity.activity_date
                ? new Date(activity.activity_date).toLocaleDateString()
                : "Date unavailable"}
            </small>
          </div>
          <span className="activity-status">
            {activity.status}
          </span>
        </div>
      ))
    ) : (
      <div className="activity-empty">
        <Icon name="clock" size={28} />
        <h3>No activity yet</h3>
        <p>
          Your equipment requests and donations will appear here
          when you submit them.
        </p>
      </div>
    )}
  </div>
</aside>

        </section>
      </main>
      {selectedItem && (
  <div className="details-overlay">
    <div className="details-modal">
      <button
        className="details-close"
        onClick={() => onSelectItem(null)}
      >
        ×
      </button>

      <h2>{selectedItem.title}</h2>

      <p><b>Category:</b> {selectedItem.category}</p>

      <p><b>Condition:</b> {selectedItem.item_condition}</p>

      <p><b>Description:</b> {selectedItem.description}</p>

      <p><b>Status:</b> {selectedItem.status}</p>

    </div>
  </div>
)}

<MobileNav onView={onView} />
    </div>
  )
}

function MobileNav({ onView }: { onView: (v: View) => void }) {
  return (
    <nav className="mobile-nav">
      <button className="active" onClick={() => onView("dashboard")}>
        <Icon name="home" />
        <span>Home</span>
      </button>
      <button onClick={() => onView("dashboard")}>
        <Icon name="search" />
        <span>Explore</span>
      </button>
      <button className="nav-give" onClick={() => onView("donate")}>
        <Icon name="plus" />
      </button>
      <button onClick={() => onView("request")}>
        <Icon name="user" />
        <span>Requests</span>
      </button>
      <button>
        <Icon name="user" />
        <span>Profile</span>
      </button>
    </nav>
  )
}

const donorSteps = ["Equipment", "Safety", "Pickup", "Review"]
const requestSteps = ["Need", "Recipient", "Delivery", "Review"]

function MultiStepForm({
  type,
  onView,
  onLogout,
  selectedItem,
  user,
}: {
  type: "donate" | "request"
  onView: (v: View) => void
  onLogout: () => void
  selectedItem?: any
  user: any
}) {
  const [step, setStep] = useState(0)
  const [urgency, setUrgency] = useState("Standard")
  const [address, setAddress] = useState("")
  const [donationTitle, setDonationTitle] = useState("")
const [donationCategory, setDonationCategory] = useState("")
const [donationCondition, setDonationCondition] = useState("Gently Used")
const [donationDescription, setDonationDescription] = useState("")
  const [complete, setComplete] = useState(false)
  const [files, setFiles] = useState(0)
  const steps = type === "donate" ? donorSteps : requestSteps

const next = async (e: FormEvent) => {
  e.preventDefault()

  if (step < 3) {
    setStep(step + 1)
    return
  }

  // HANDLE EQUIPMENT REQUEST
  if (type === "request") {
    if (!selectedItem?.id || !user?.name || !user?.email) {
      alert("Missing equipment or user details. Please login again.")
      return
    }

    try {
      const response = await fetch("http://localhost:5000/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          equipment_id: selectedItem.id,
          requester_name: user.name,
          requester_email: user.email,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Request submission failed")
      }

      alert("Your equipment request was submitted successfully!")
      setComplete(true)
    } catch (error) {
      console.error("Request error:", error)
      alert("Unable to submit your request. Please try again.")
    }

    return
  }

  // HANDLE DONATION
  if (type === "donate") {
    if (!user?.name || !user?.email) {
      alert("Please login again before submitting a donation.")
      return
    }

    if (!donationTitle || !donationCategory) {
      alert("Please enter the equipment name and category.")
      return
    }

    try {
      const response = await fetch("http://localhost:5000/donation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          donor_name: user.name,
          donor_email: user.email,
          title: donationTitle,
          category: donationCategory,
          item_condition: donationCondition,
          description: donationDescription,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Donation submission failed")
      }

      alert("Donation submitted successfully! It is awaiting NGO review.")
      setComplete(true)
    } catch (error) {
      console.error("Donation error:", error)
      alert("Unable to submit donation. Please try again.")
    }

    return
  }
}

  if (complete)
    return (
      <div className="app-shell">
        <Header onView={onView} onLogout={onLogout} />
        <main className="success-page">
          <div className="success-check">
            <Icon name="check" size={38} />
          </div>
          <span className="eyebrow">Submitted successfully</span>
          <h1>
            {type === "donate"
              ? "Your donation is now under review"
              : "Your request is in caring hands"}
          </h1>
          <p>
            A verified NGO coordinator will review your details and contact you
            within 24 hours. You can follow every update from your dashboard.
          </p>
          <div className="reference">
            <small>REFERENCE NUMBER</small>
            <b>MR-{type === "donate" ? "D" : "R"}-20842</b>
            <span>
              <Icon name="shield" size={16} /> NGO verification pending
            </span>
          </div>
          <button className="primary" onClick={() => onView("dashboard")}>
            Return to dashboard <Icon name="arrow" />
          </button>
        </main>
      </div>
    )

  return (
    <div className="app-shell">
      <Header onView={onView} onLogout={onLogout} />
      <main className="form-page">
        <button
          className="back-link"
          onClick={() => (step ? setStep(step - 1) : onView("dashboard"))}
        >
          <span>←</span> Back to {step ? "previous step" : "dashboard"}
        </button>
        <div className="form-heading">
          <span className={`form-heading-icon ${type}`}>
            <Icon name={type === "donate" ? "heart" : "box"} size={28} />
          </span>
          <div>
            <span className="eyebrow">
              {type === "donate"
                ? "Give equipment a second life"
                : "We’re here to help"}
            </span>
            <h1>
              {type === "donate"
                ? "Donate medical equipment"
                : "Request medical equipment"}
            </h1>
            <p>
              {type === "donate"
                ? "Your contribution can restore someone’s mobility and independence."
                : "Share what you need and we’ll connect you with verified support."}
            </p>
          </div>
        </div>
        <div className="stepper">
          {steps.map((s, i) => (
            <div
              className={`${i === step ? "active" : ""} ${
                i < step ? "done" : ""
              }`}
              key={s}
            >
              <span>{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
              <b>{s}</b>
              {i < 3 && <i />}
            </div>
          ))}
        </div>
        <div className="form-layout">
        
          <form className="main-form" onSubmit={next}>
            <div className="form-card">
              <div className="form-card-title">
                <span>Step {step + 1} of 4</span>
                <h2>{getStepTitle(type, step)}</h2>
                <p>{getStepDescription(type, step)}</p>
              </div>
              {renderFormStep(
  type,
  step,
  urgency,
  setUrgency,
  files,
  setFiles,
  setStep,
  address,
  setAddress,
  donationTitle,
  setDonationTitle,
  donationCategory,
  setDonationCategory,
  donationCondition,
  setDonationCondition,
  donationDescription,
  setDonationDescription
)}
            </div>
            <div className="form-buttons">
              <button
                type="button"
                className="secondary"
                onClick={() => (step ? setStep(step - 1) : onView("dashboard"))}
              >
                {step ? "Previous" : "Save for later"}
              </button>
              <button className="primary" type="submit">
                {step === 3 ? "Submit for verification" : "Continue"}
                <Icon name="arrow" />
              </button>
            </div>
          </form>
          <aside className="form-aside">
            <div className="verification-card">
              <span>
                <Icon name="shield" />
              </span>
              <h3>NGO-verified process</h3>
              <p>
                Every{" "}
                {type === "donate"
                  ? "donation is safety-checked before reaching a recipient"
                  : "request is reviewed fairly by a verified local partner"}
                .
              </p>
              <div>
                <Icon name="check" size={15} /> Identity protected
              </div>
              <div>
                <Icon name="check" size={15} /> Transparent updates
              </div>
              <div>
                <Icon name="check" size={15} /> No hidden fees
              </div>
            </div>
            <div className="rating-card">
              <div className="avatar">{type === "donate" ? "AM" : "RS"}</div>
              <div>
                <small>Your community rating</small>
                <b>
                  ★ 4.9{" "}
                  <span>
                    Trusted {type === "donate" ? "donor" : "recipient"}
                  </span>
                </b>
              </div>
            </div>
            <div className="help-card">
              <Icon name="heart" />
              <div>
                <b>Need a little help?</b>
                <p>Our care team can guide you.</p>
                <button>Chat with support</button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

function getStepTitle(type: string, step: number) {
  const titles =
    type === "donate"
      ? [
          "Tell us about the equipment",
          "Complete a safety check",
          "Where should we collect it?",
          "Review your donation",
        ]
      : [
          "What do you need?",
          "Who is this for?",
          "Where should we deliver?",
          "Review your request",
        ]
  return titles[step]
}
function getStepDescription(type: string, step: number) {
  const desc =
    type === "donate"
      ? [
          "Add clear details and photos so we can assess it quickly.",
          "Help us confirm the equipment is safe and ready to use.",
          "We’ll coordinate a convenient, no-cost pickup.",
          "Confirm everything looks right before NGO verification.",
        ]
      : [
          "Choose the equipment and tell us how soon it is needed.",
          "These details help the NGO make a fair, informed match.",
          "Tell us the safest and easiest way to reach you.",
          "Confirm your details before sending for verification.",
        ]
  return desc[step]
}

function renderFormStep(
  type: "donate" | "request",
  step: number,
  urgency: string,
  setUrgency: (v: string) => void,
  files: number,
  setFiles: (n: number) => void,
  setStep: (step: number) => void,
  address: string,
setAddress: (value: string) => void,
donationTitle: string,
setDonationTitle: (value: string) => void,
donationCategory: string,
setDonationCategory: (value: string) => void,
donationCondition: string,
setDonationCondition: (value: string) => void,
donationDescription: string,
setDonationDescription: (value: string) => void,
) {
  if (type === "donate" && step === 0)
    return (
      <div className="fields">
        <label>
  Equipment category
  <select
    required
    value={donationCategory}
    onChange={(e) => setDonationCategory(e.target.value)}
  >
    <option value="" disabled>Select a category</option>
    <option>Wheelchair</option><option>Wheelchairs</option>
<option>Oxygen Concentrators</option>
<option>Hospital Beds</option>
<option>Walking Aids</option>
<option>Crutches</option>
<option>Nebulizers</option>
<option>Blood Pressure Monitors</option>
<option>Pulse Oximeters</option>
<option>Suction Machines</option>
<option>Commode Chairs</option>
<option>Patient Monitors</option>
<option>IV Stands</option>
  </select>
</label>
        <label>
  Equipment name
  <input
    required
    placeholder="e.g. Lightweight foldable wheelchair"
    value={donationTitle}
    onChange={(e) => setDonationTitle(e.target.value)}
  />
</label>
        <div className="two-col">
          <label>
            Brand (optional)
            <input
              placeholder="Brand name"
              value={donationCategory}
              onChange={(e) => setDonationCategory(e.target.value)}
            />
          </label>
          <label>
            Condition
            <select
  required
  value={donationCondition}
  onChange={(e) => setDonationCondition(e.target.value)}
>
  <option value="Like New">Like New</option>
  <option value="Gently Used">Gently Used</option>
  <option value="Needs minor repair">Needs minor repair</option>
</select>
          </label>
        </div>
        <label>
          Upload photos
          <span className="upload" tabIndex={0}>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setFiles(e.target.files?.length || 0)}
            />
            <Icon name="image" size={28} />
            <b>
              {files
                ? `${files} photo${files > 1 ? "s" : ""} selected`
                : "Drop photos here or browse"}
            </b>
            <small>PNG or JPG, up to 10 MB each · Add at least 2 angles</small>
          </span>
        </label>
      </div>
    )
  if (type === "donate" && step === 1)
    return (
      <div className="checklist">
        <p>Please confirm each statement:</p>
        {[
          "The equipment is clean and free of visible damage",
          "All brakes, locks, and moving parts work correctly",
          "No electrical wires are exposed or frayed",
          "Original accessories and instruction manual are included when available",
        ].map((x) => (
          <label key={x}>
            <input required type="checkbox" />
            <span>
              <Icon name="check" size={14} />
            </span>
            {x}
          </label>
        ))}
        <label className="notes">
          Anything our safety team should know?
          <textarea
  placeholder="Add optional notes about maintenance, age, or repairs..."
  value={donationDescription}
  onChange={(e) => setDonationDescription(e.target.value)}
/>
        </label>
      </div>
    )
  if (type === "donate" && step === 2)
  return <AddressFields pickup address={address} setAddress={setAddress} />
  if (type === "request" && step === 0)
    return (
      <div className="fields">
        <label>
          Equipment needed
          <select required defaultValue="">
            <option value="" disabled>
              Select equipment
            </option>
              <option>Wheelchairs</option>
<option>Oxygen Concentrators</option>
<option>Hospital Beds</option>
<option>Walking Aids</option>
<option>Crutches</option>
<option>Nebulizers</option>
<option>Blood Pressure Monitors</option>
<option>Pulse Oximeters</option>
<option>Suction Machines</option>
<option>Commode Chairs</option>
<option>Patient Monitors</option>
<option>IV Stands</option>
          </select>
        </label>
        <label>
          Urgency level
          <div className="urgency">
            <button
              type="button"
              className={urgency === "Standard" ? "active" : ""}
              onClick={() => setUrgency("Standard")}
            >
              <Icon name="clock" />
              <span>
                <b>Standard</b>
                <small>Needed within 1–2 weeks</small>
              </span>
            </button>
            <button
              type="button"
              className={urgency === "Urgent" ? "active urgent" : ""}
              onClick={() => setUrgency("Urgent")}
            >
              <Icon name="heart" />
              <span>
                <b>Urgent</b>
                <small>Needed within 48 hours</small>
              </span>
            </button>
          </div>
        </label>
        <label>
          Tell us a little more
          <textarea
            required
            placeholder="Describe the recipient’s mobility or care needs..."
          />
        </label>
      </div>
    )
  if (type === "request" && step === 1)
    return (
      <div className="fields">
        <div className="two-col">
          <label>
            Recipient first name
            <input required placeholder="First name" />
          </label>
          <label>
            Last name
            <input required placeholder="Last name" />
          </label>
        </div>
        <div className="two-col">
          <label>
            Age
            <input required type="number" placeholder="Age" />
          </label>
          <label>
            Your relationship
            <select>
              <option>Self</option>
              <option>Family member</option>
              <option>Caregiver</option>
            </select>
          </label>
        </div>
        <label>
          Optional medical necessity document
          <span className="upload compact">
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => setFiles(e.target.files?.length || 0)}
            />
            <Icon name="image" />
            <b>
              {files ? "Document attached" : "Upload prescription or care note"}
            </b>
            <small>PDF, PNG, or JPG · Your document stays private</small>
          </span>
        </label>
      </div>
    )
  if (type === "request" && step === 2)
  return <AddressFields address={address} setAddress={setAddress} />
  return (
    <div className="review-box">
      <div>
        <span>
          <Icon name={type === "donate" ? "box" : "heart"} />
        </span>
        <p>
          <small>{type === "donate" ? "EQUIPMENT" : "REQUEST"}</small>
          <b>
            {type === "donate"
              ? "Lightweight wheelchair"
              : "Wheelchair · Standard urgency"}
          </b>
        </p>
        <button type="button" onClick={() => setStep(0)}>
  Edit
</button>
      </div>
      <div>
        <span>
          <Icon name="location" />
        </span>
        <p>
          <small>{type === "donate" ? "PICKUP" : "DELIVERY"}</small>
          <b>{address || "Address not entered"}</b>
        </p>
        <button type="button" onClick={() => setStep(2)}>
  Edit
</button>
      </div>
      <div>
        <span>
          <Icon name="shield" />
        </span>
        <p>
          <small>VERIFICATION</small>
          <b>Ready for NGO review</b>
        </p>
      </div>
      <label className="consent">
        <input required type="checkbox" /> I confirm these details are correct
        and agree to MedRelief’s safety and community guidelines.
      </label>
    </div>
  )
}

function AddressFields({
  pickup = false,
  address,
  setAddress,
}: {
  pickup?: boolean
  address: string
  setAddress: (value: string) => void
}) {
  return (
    <div className="fields">
      <label>
        Full address
        <textarea
          required
          placeholder="House / flat number, street, area"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </label>
      <div className="two-col">
        <label>
          City
          <input required placeholder="City" />
        </label>
        <label>
          Postal code
          <input required placeholder="Postal code" />
        </label>
      </div>
      <label>
        {pickup ? "Pickup" : "Delivery"} instructions (optional)
        <textarea
          placeholder={
            pickup
              ? "e.g. lift available, call before arriving"
              : "e.g. building access, preferred contact time"
          }
        />
      </label>
      <label>
        Preferred time
        <select>
          <option>Morning, 9 AM–12 PM</option>
          <option>Afternoon, 12–4 PM</option>
          <option>Evening, 4–7 PM</option>
        </select>
      </label>
    </div>
  )
}

function NgoDashboard({
  user,
  onView,
  onLogout,
}: {
  user: any
  onView: (v: View) => void
  onLogout: () => void
}) {
  const [requestFilter, setRequestFilter] = useState("All")
const [requests, setRequests] = useState<any[]>([])
const [requestLoading, setRequestLoading] = useState(true)
const [requestError, setRequestError] = useState("")
const [donations, setDonations] = useState<any[]>([])
const [donationFilter, setDonationFilter] = useState("All")
const [donationLoading, setDonationLoading] = useState(true)
const [donationError, setDonationError] = useState("")
const [inventory, setInventory] = useState<any[]>([])
const [showAddInventory, setShowAddInventory] = useState(false)
const [newItem, setNewItem] = useState({
  title: "",
  category: "",
  item_condition: "Good",
  description: "",
  status: "Available",
})
const [savingInventory, setSavingInventory] = useState(false)
const [inventoryLoading, setInventoryLoading] = useState(true)

const addInventory = async () => {
  if (!newItem.title.trim() || !newItem.category.trim()) {
    alert("Please enter equipment name and category")
    return
  }

  try {
    setSavingInventory(true)

    const response = await fetch("http://localhost:5000/equipment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newItem),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || "Failed to add equipment")
    }

    alert("Equipment added successfully!")

    setNewItem({
      title: "",
      category: "",
      item_condition: "Good",
      description: "",
      status: "Available",
    })

    setShowAddInventory(false)

    const updated = await fetch("http://localhost:5000/equipment")
    setInventory(await updated.json())
  } catch (error) {
    alert(error instanceof Error ? error.message : "Something went wrong")
  } finally {
    setSavingInventory(false)
  }
}

// Load NGO requests
useEffect(() => {
  const loadNgoRequests = async () => {
    try {
      setRequestLoading(true)
      setRequestError("")

      const response = await fetch("http://localhost:5000/ngo/requests")
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to load requests")
      }

      setRequests(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("NGO requests error:", error)
      setRequestError("Unable to load requests.")
    } finally {
      setRequestLoading(false)
    }
  }

  loadNgoRequests()
}, [])

// Load inventory
useEffect(() => {
  const loadInventory = async () => {
    try {
      const response = await fetch("http://localhost:5000/equipment")

      if (!response.ok) {
        throw new Error("Failed to load inventory")
      }

      const data = await response.json()
      setInventory(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Inventory loading error:", error)
    } finally {
      setInventoryLoading(false)
    }
  }

  loadInventory()
}, [])

// Load NGO donations
useEffect(() => {
  const loadNgoDonations = async () => {
    try {
      setDonationLoading(true)
      setDonationError("")

      const response = await fetch("http://localhost:5000/ngo/donations")
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to load donations")
      }

      setDonations(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("NGO donations error:", error)
      setDonationError("Unable to load donations.")
    } finally {
      setDonationLoading(false)
    }
  }

  loadNgoDonations()
}, [])
const updateDonationStatus = async (
  id: number,
  action: "approve" | "reject"
) => {
  try {
    const response = await fetch(
      `http://localhost:5000/donations/${id}/${action}`,
      { method: "PUT" }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `Unable to ${action} donation`)
    }

    setDonations((current) =>
      current.map((donation) =>
        donation.id === id
          ? {
              ...donation,
              status: action === "approve" ? "Approved" : "Rejected",
            }
          : donation
      )
    )

    alert(`Donation ${action}d successfully!`)
  } catch (error: any) {
    alert(error.message || "Could not connect to the server")
  }
}
const updateRequestStatus = async (
  id: number,
  action: "approve" | "reject"
) => {
  try {
    const response = await fetch(
      `http://localhost:5000/${action}/${id}`,
      { method: "PUT" }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `Unable to ${action} request`)
    }

    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              status: action === "approve" ? "Approved" : "Rejected",
            }
          : request
      )
    )

    alert(`Request ${action === "approve" ? "approved" : "rejected"} successfully!`)
  } catch (error: any) {
    console.error(`${action} error:`, error)
    alert(error.message || "Could not connect to the server")
  }
}

const approve = (id: number) => updateRequestStatus(id, "approve")
const reject = (id: number) => updateRequestStatus(id, "reject")

const pendingCount = requests.filter(
  (r) => r.status?.toLowerCase() === "pending"
).length

const approvedCount = requests.filter(
  (r) => r.status?.toLowerCase() === "approved"
).length

const rejectedCount = requests.filter(
  (r) => r.status?.toLowerCase() === "rejected"
).length

  const visible =
    requestFilter === "All"
      ? requests
      : requests.filter((r) => r.status === requestFilter)

  const visibleDonations =
    donationFilter === "All"
      ? donations
      : donations.filter(
          (d) =>
            String(d.status || "Pending").toLowerCase() ===
            donationFilter.toLowerCase()
        )
  return (
    <div className="app-shell ngo-shell">
      <Header ngo user={user} onView={onView} onLogout={onLogout} />
      <main>
        <section className="ngo-welcome">

{showAddInventory && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.55)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      padding: "20px",
    }}
  >
    <form
      onSubmit={(e) => {
        e.preventDefault()
        addInventory()
      }}
      style={{
        background: "white",
        padding: "28px",
        borderRadius: "14px",
        width: "100%",
        maxWidth: "450px",
        display: "grid",
        gap: "14px",
        color: "#222",
      }}
    >
      <h2>Add New Equipment</h2>

      <input
        placeholder="Equipment name"
        value={newItem.title}
        onChange={(e) =>
          setNewItem({ ...newItem, title: e.target.value })
        }
        required
      />

      <input
        placeholder="Category"
        value={newItem.category}
        onChange={(e) =>
          setNewItem({ ...newItem, category: e.target.value })
        }
        required
      />

      <label>Condition</label>
      <select
        value={newItem.item_condition}
        onChange={(e) =>
          setNewItem({ ...newItem, item_condition: e.target.value })
        }
      >
        <option value="Good">Good</option>
        <option value="New">New</option>
        <option value="Fair">Fair</option>
        <option value="Needs Repair">Needs Repair</option>
      </select>

      <textarea
        placeholder="Equipment description"
        value={newItem.description}
        onChange={(e) =>
          setNewItem({ ...newItem, description: e.target.value })
        }
      />

      <label>Availability</label>
      <select
        value={newItem.status}
        onChange={(e) =>
          setNewItem({ ...newItem, status: e.target.value })
        }
      >
        <option value="Available">Available</option>
        <option value="Unavailable">Unavailable</option>
      </select>

      <button type="submit" className="primary" disabled={savingInventory}>
        {savingInventory ? "Saving..." : "Add Equipment"}
      </button>

      <button
        type="button"
        onClick={() => setShowAddInventory(false)}
      >
        Cancel
      </button>
    </form>
  </div>
)}

          <div>
            <span className="eyebrow">NGO Operations Portal</span>
            <h1>Good morning, {user?.name || "NGO Team"}</h1>
            <p>
              Here’s what needs your team’s attention across the region today.
            </p>
          </div>
          <button
  className="primary"
  onClick={() => setShowAddInventory(true)}
>
  <Icon name="plus" /> Add inventory
</button>
        </section>
        
        <section className="stats-grid">
  <article>
    <span className="stat-icon c0"><Icon name="heart" /></span>
    <div>
      <small>Incoming requests</small>
      <strong>{requests.length}</strong>
      <em>{pendingCount} awaiting review</em>
    </div>
  </article>

  <article>
    <span className="stat-icon c1"><Icon name="check" /></span>
    <div>
      <small>Approved requests</small>
      <strong>{approvedCount}</strong>
      <em>Approved by your team</em>
    </div>
  </article>

  <article>
    <span className="stat-icon c2"><Icon name="close" /></span>
    <div>
      <small>Rejected requests</small>
      <strong>{rejectedCount}</strong>
      <em>Reviewed requests</em>
    </div>
  </article>

  <article>
    <span className="stat-icon c3"><Icon name="clock" /></span>
    <div>
      <small>Pending review</small>
      <strong>{pendingCount}</strong>
      <em>Needs your attention</em>
    </div>
  </article>
</section>
        <section className="ngo-grid">
          <div className="requests-panel panel">
            <div className="panel-head">
              <div>
                <h2>Incoming requests</h2>
                <p>Review and match people with available equipment</p>
              </div>
                <button onClick={() => setRequestFilter("Pending")}>
  View queue <Icon name="arrow" size={16} />
</button>
            </div>
            <div className="request-filters">
              {["All", "Pending", "Approved", "Rejected"].map((f) => (
                <button
                  className={requestFilter === f ? "active" : ""}
                  onClick={() => setRequestFilter(f)}
                  key={f}
                >
                  {f}
                  {f === "All" && ` ${requests.length}`}
                </button>
              ))}
            </div>
            <div className="request-table">
                <div className="table-row table-head">
  <span>Recipient</span>
  <span>Equipment needed</span>
  <span>Priority</span>
  <span>Action</span>
</div>
              {requestLoading && (
  <div className="empty">Loading incoming requests...</div>
)}

{requestError && (
  <div className="empty">{requestError}</div>
)}
              {!requestLoading && !requestError && visible.map((r) => (
                <div className="table-row" key={r.id}>
                  <span data-label="Recipient">
                    <i>
  {String(r.requester_name || "User")
  .split(" ")
  .map((x: string) => x[0])
  .join("")
  .toUpperCase()}
</i>
<b>
                      {r.requester_name}
                      <small>
  {r.request_date
    ? new Date(r.request_date).toLocaleDateString()
    : `Request #${r.id}`}
</small>
                    </b>
                  </span>
                  <span data-label="Equipment">
                    <b>{r.equipment_title || "Equipment Unavailable"}</b>
                  </span>
                  <span data-label="Priority">
                    <em className={r.status.toLowerCase()}>{r.status}</em>
                  </span>
                  
<span data-label="Action">
  {r.status?.toLowerCase() === "pending" ? (
    <>
      <button
        className="approve"
        onClick={() => approve(r.id)}
      >
        ✓ Approve
      </button>

      <button
        className="reject"
        onClick={() => reject(r.id)}
      >
        ✕ Reject
      </button>
    </>
  ) : (
    <em className={String(r.status || "pending").toLowerCase()}>
  {r.status || "Pending"}
</em>
  )}
</span>

                </div>
              ))}
              {!visible.length && (
                <div className="empty">No requests in this queue.</div>
              )}
            </div>
          </div>
              <div className="requests-panel panel">
  <div className="panel-head">
    <div>
      <h2>Incoming Donations</h2>
      <p>Review equipment offered by community donors</p>
    </div>
    <button onClick={() => setDonationFilter("Pending")}>
      View pending
      <Icon name="arrow" size={16} />
    </button>
  </div>

  <div className="request-filters">
    {["All", "Pending", "Approved", "Rejected"].map((f) => (
      <button
        key={f}
        className={donationFilter === f ? "active" : ""}
        onClick={() => setDonationFilter(f)}
      >
        {f}
      </button>
    ))}
  </div>

  <div className="request-table">
    <div className="table-row table-head">
      <span>Donor</span>
      <span>Equipment</span>
      <span>Status</span>
      <span>Action</span>
    </div>

    {donationLoading && (
      <div className="empty">Loading incoming donations...</div>
    )}

    {donationError && (
      <div className="empty">{donationError}</div>
    )}

    {!donationLoading &&
      !donationError &&
      visibleDonations.map((d) => (
        <div className="table-row" key={d.id}>
          <span data-label="Donor">
            <b>
              {d.donor_name || "Donor"}
              <small>{d.donor_email || "No email"}</small>
            </b>
          </span>

          <span data-label="Equipment">
            <b>{d.equipment_title || d.title || "Equipment"}</b>
            <small>
              {d.category || "Category unavailable"}
              {" · "}
              {d.item_condition || "Condition unavailable"}
            </small>
          </span>

          <span data-label="Status">
            <em className={String(d.status || "Pending").toLowerCase()}>
              {d.status || "Pending"}
            </em>
          </span>

          <span data-label="Action">
            {String(d.status || "Pending").toLowerCase() === "pending" ? (
              <>
                <button
                  className="approve"
                  onClick={() => updateDonationStatus(d.id, "approve")}
                >
                  ✓ Approve
                </button>

                <button
                  className="reject"
                  onClick={() => updateDonationStatus(d.id, "reject")}
                >
                  ✕ Reject
                </button>
              </>
            ) : (
              <b>{d.status}</b>
            )}
          </span>
        </div>
      ))}

    {!donationLoading &&
      !donationError &&
      visibleDonations.length === 0 && (
        <div className="empty">No donations in this queue.</div>
      )}
  </div>
</div>
          <div className="inventory-panel panel">
            <div className="panel-head">
              <div>
                <h2>Hub inventory</h2>
                <p>New Delhi Central Hub</p>
              </div>
              <button>
                Manage all <Icon name="arrow" size={16} />
              </button>
            </div>
            <div className="inventory-list">
  {inventoryLoading ? (
    <div className="empty">Loading inventory...</div>
  ) : inventory.length === 0 ? (
    <div className="empty">No equipment records found.</div>
  ) : (
    Object.entries(
      inventory.reduce((groups: Record<string, any[]>, item) => {
        const category = item.category || "Other"
        if (!groups[category]) groups[category] = []
        groups[category].push(item)
        return groups
      }, {})
    ).map(([category, items], index) => {
      const available = items.filter((item) =>
        String(item.status || "").toLowerCase().includes("available")
      ).length

      const percentage = Math.round(
        (available / items.length) * 100
      )
      const addInventory = async () => {
  if (!newItem.title.trim() || !newItem.category.trim()) {
    alert("Please enter equipment name and category")
    return
  }

  try {
    setSavingInventory(true)

    const response = await fetch("http://localhost:5000/equipment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newItem),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || data.error || "Failed to add equipment")
    }

    alert("Equipment added successfully!")

    setNewItem({
      title: "",
      category: "",
      item_condition: "Good",
      description: "",
      status: "Available",
    })

    setShowAddInventory(false)

    const updated = await fetch("http://localhost:5000/equipment")
    setInventory(await updated.json())
  } catch (error) {
    alert(error instanceof Error ? error.message : "Something went wrong")
  } finally {
    setSavingInventory(false)
  }
}

      return (
        <div key={category}>
          <span className={`inventory-icon i${index % 4}`}>
            <EquipmentArt type={category} />
          </span>

          <p>
            <b>{category}</b>
            <small>{items.length} total items</small>
            <i>
              <em style={{ width: `${percentage}%` }} />
            </i>
          </p>

          <strong>
            {available}
            <small>available</small>
          </strong>
        </div>
      )
    })
  )}
            </div>
          
          </div>
        </section>
      </main>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState<View>("login")
  const [user, setUser] = useState<any>(null)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  if (view === "login")
  return (
    <Login
      onLogin={(loggedInUser) => {
  setUser(loggedInUser);

  const role = String(loggedInUser?.role || "")
    .trim()
    .toLowerCase();

  if (role === "ngo") {
    setView("ngo");
  } else {
    setView("dashboard");
  }
}}
    />
  )
  if (view === "dashboard")
  return (
    <>
      <Dashboard
  user={user}
  onView={setView}
  onLogout={() => {
    setUser(null)
    setSelectedItem(null)
    setView("login")
  }}
  selectedItem={selectedItem}
  onSelectItem={setSelectedItem}
/>

      <GeminiAssistant />
    </>
  )
  if (view === "ngo")
  return (
    <NgoDashboard
      user={user}
      onView={setView}
      onLogout={() => {
        setUser(null);
        setView("login");
      }}
    />
  )
  return (
    <MultiStepForm
  type={view === "donate" ? "donate" : "request"}
  onView={setView}
  onLogout={() => {
    setUser(null)
    setView("login")
  }}
  selectedItem={selectedItem}
  user={user}
/>
  )
}
