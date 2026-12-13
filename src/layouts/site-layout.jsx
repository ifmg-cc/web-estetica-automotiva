import Header from './header.jsx'
import Footer from './footer.jsx'

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
