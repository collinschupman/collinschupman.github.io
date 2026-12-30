import { Github, Linkedin, Mail } from 'lucide-react'

export const email = 'mailto:collinschupman@gmail.com'
export const linkedIn = 'https://www.linkedin.com/in/cschupman/'
export const github = 'https://github.com/collinschupman'

export default function ContactLinks() {
  return (
    <div className="contact-links">
      <a href={email}><Mail size={20} aria-hidden /> Email</a>
      <a href={linkedIn} target="_blank" rel="noopener noreferrer">
        <Linkedin size={20} aria-hidden /> LinkedIn
      </a>
      <a href={github} target="_blank" rel="noopener noreferrer">
        <Github size={20} aria-hidden /> GitHub
      </a>
    </div>
  )
}
