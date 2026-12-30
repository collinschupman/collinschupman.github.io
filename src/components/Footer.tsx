import ContactLinks from './ContactLinks'

export default function Footer() {
  return (
    <footer className="site-footer">
      <h2>Get in touch</h2>
      <ContactLinks />
      <p>&copy; {new Date().getFullYear()} Collin Schupman</p>
    </footer>
  )
}
