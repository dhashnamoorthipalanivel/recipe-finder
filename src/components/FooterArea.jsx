import React from 'react'
import footerLogo from '../assets/images/footer_logo.png'

const FooterArea = () => {

  const quickLink = ["About Us", "Our Stories", "Work with Us", "User Testimonials"]
  const contacts = ["Phone Number", "Email Address", "Social Media", "Company Locations"]
  return (
    <footer className="w-full px-4 py-8 bg-gray-950 rounded-t-2xl text-gray-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Logo & Description */}
        <div className="flex flex-col items-start gap-4">
          <img src={footerLogo} alt="Flavoriz Logo" className="h-[100px] object-contain" />
          <p className="text-sm leading-relaxed">
            Join Flavouriz now and embark on a cultural journey to explore, create, and savor amazing recipes!
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex justify-evenly">
          <div>
            <h5 className="text-gray-300 font-semibold mb-3">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              {quickLink.map((link, index) => (<li className="hover:text-orange-400 cursor-pointer" key={index}>{link}</li>))}
            </ul>
          </div>

          {/* Contact Info */}
          <div >
            <h5 className="text-gray-300 font-semibold mb-3">Contact</h5>
            <ul className="space-y-2 text-sm">
              {contacts.map((item, index) => (<li className="hover:text-orange-400 cursor-pointer" key={index}>{item}</li>))}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 my-6" />

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-evenly items-center text-xs gap-2">
        <p>&copy; 2025 Flavoriz. All rights reserved.</p>
        <p className="space-x-2">
          <span className="hover:text-orange-400 cursor-pointer">Privacy Policy</span>
          <span>|</span>
          <span className="hover:text-orange-400 cursor-pointer">Terms & Conditions</span>
        </p>
      </div>
    </footer>
  )
}

export default FooterArea
