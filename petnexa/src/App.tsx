import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import { useAuth } from './context/AuthContext'
import { PetProvider } from './context/PetContext'
import { CartProvider } from './context/CartContext'
import { useRoute, type Route } from './hooks/useRoute'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Vaccination from './pages/Vaccination'
import EmergencyQR from './pages/EmergencyQR'
import Community from './pages/Community'
import Store from './pages/Store'
import AIAnalyzer from './pages/AIAnalyzer'
import Profile from './pages/Profile'
import PublicPet from './pages/PublicPet'

function Shell() {
  const { route, go } = useRoute()

  const pages: Record<Route, JSX.Element> = {
    home: <Home onNavigate={go} />,
    vaccination: <Vaccination onNavigate={go} />,
    emergency: <EmergencyQR onNavigate={go} />,
    community: <Community />,
    store: <Store />,
    analyzer: <AIAnalyzer />,
    profile: <Profile onNavigate={go} />,
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar route={route} onNavigate={go} />
      <main key={route} className="flex-1 animate-fade-in">{pages[route]}</main>
      <Footer onNavigate={go} />
      <CartDrawer />
    </div>
  )
}

export default function App() {
  const { user, loading } = useAuth()
  const scanned = window.location.hash.match(/^#\/pet\/([a-f0-9]+)/)
  if (scanned) return <PublicPet id={scanned[1]} />
  if (loading) return <p className="grid min-h-screen place-items-center font-semibold text-ink-500">Loading...</p>
  if (!user) return <Auth />

  return (
    <PetProvider key={user.id} userId={user.id}>
      <CartProvider userId={user.id}>
        <Shell />
      </CartProvider>
    </PetProvider>
  )
}
