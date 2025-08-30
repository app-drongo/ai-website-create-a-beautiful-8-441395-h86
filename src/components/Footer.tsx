// Footer Component
// Generated: 2025-08-30T10:40:41.146Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Calculator,
  Shield,
  CreditCard,
  FileText
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Features",
      links: [
        { name: "Invoice Creation", href: "/features/invoicing" },
        { name: "Expense Tracking", href: "/features/expenses" },
        { name: "Financial Reports", href: "/features/reports" },
        { name: "Tax Management", href: "/features/taxes" },
        { name: "Payment Processing", href: "/features/payments" },
        { name: "Multi-Currency", href: "/features/currency" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "Small Business", href: "/solutions/small-business" },
        { name: "Freelancers", href: "/solutions/freelancers" },
        { name: "Accountants", href: "/solutions/accountants" },
        { name: "Enterprise", href: "/solutions/enterprise" },
        { name: "Integrations", href: "/integrations" },
        { name: "API Access", href: "/api" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Invoice Templates", href: "/templates" },
        { name: "Tax Guides", href: "/guides/taxes" },
        { name: "Accounting Tips", href: "/guides/accounting" },
        { name: "Webinars", href: "/webinars" },
        { name: "Case Studies", href: "/case-studies" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Security", href: "/security" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Contact Support", href: "/support" },
        { name: "Partner Program", href: "/partners" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/invoicepro" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/invoicepro" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/invoicepro" },
    { name: "GitHub", icon: Github, href: "https://github.com/invoicepro" }
  ]

  return (
    <footer className="bg-background border-t border-muted">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Calculator className="size-5 text-background" />
                </div>
                <span className="font-bold text-xl text-foreground">InvoicePro</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Streamline your financial operations with our comprehensive invoicing and accounting solution. 
                Trusted by thousands of businesses worldwide for accurate, efficient financial management.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="size-4 text-primary" />
                <span>Bank-level Security</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <CreditCard className="size-4 text-primary" />
                <span>PCI Compliant</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">support@invoicepro.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">1-800-INVOICE (468-6423)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Financial District, New York, NY</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-foreground">Financial Updates</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-muted rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Get tax updates, accounting tips, and product news. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-foreground">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-muted bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 InvoicePro. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Built with <Heart className="size-3 text-accent fill-current" /> for financial success
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-muted/30">
            <Link href="/compliance" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              SOX Compliance
            </Link>
            <Link href="/gdpr" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              GDPR
            </Link>
            <Link href="/accessibility" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Accessibility
            </Link>
            <Link href="/status" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              System Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}