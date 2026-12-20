import './style.css'

// Mobile Navigation
const menuBtn = document.getElementById('menu-btn')
const mobileMenu = document.getElementById('mobile-menu')

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')

  const isOpen = !mobileMenu.classList.contains('hidden')

  menuBtn.setAttribute('aria-expanded', isOpen)
  menuBtn.textContent = isOpen ? '✕' : '☰'
})

// Close mobile menu after clicking a link
const navLinks = mobileMenu.querySelectorAll('a')

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden')
    menuBtn.textContent = '☰'
    menuBtn.setAttribute('aria-expanded', 'false')
  })
})

// Automatically update footer year
document.getElementById('year').textContent =
  new Date().getFullYear()

// Contact Form
const contactForm = document.getElementById('contact-form')
const formStatus = document.getElementById('form-status')

contactForm.addEventListener('submit', (event) => {
  event.preventDefault()

  formStatus.textContent =
    'Thank you! Your form is working. Connect a backend to receive messages.'

  contactForm.reset()
})