// Services Component
// Generated: 2025-08-30T10:40:41.146Z
// Template: services-c001
// Context: Product
// Position: pages.1.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText,
  Calculator,
  Receipt,
  TrendingUp,
  CreditCard,
  Shield,
  Clock,
  Users,
  ArrowRight
} from "lucide-react"

export default function Services() {
  const features = [
    {
      id: "smart-invoicing",
      title: "Smart Invoicing",
      description: "Create professional invoices in seconds with automated calculations, tax handling, and customizable templates.",
      icon: FileText,
      badge: "Most Popular",
      benefits: ["Auto Tax Calculation", "Custom Branding", "Multi-Currency"],
      link: "/features/invoicing"
    },
    {
      id: "expense-tracking",
      title: "Expense Management",
      description: "Track business expenses effortlessly with receipt scanning, categorization, and real-time reporting.",
      icon: Receipt,
      benefits: ["Receipt Scanning", "Auto Categorization", "Mileage Tracking"],
      link: "/features/expenses"
    },
    {
      id: "financial-reporting",
      title: "Financial Analytics",
      description: "Get deep insights into your business performance with comprehensive reports and cash flow analysis.",
      icon: TrendingUp,
      badge: "Pro Feature",
      benefits: ["P&L Reports", "Cash Flow Analysis", "Tax Summaries"],
      link: "/features/reporting"
    },
    {
      id: "accounting-automation",
      title: "Automated Bookkeeping",
      description: "Streamline your accounting with automated transaction categorization and bank reconciliation.",
      icon: Calculator,
      benefits: ["Bank Sync", "Auto Reconciliation", "Journal Entries"],
      link: "/features/bookkeeping"
    },
    {
      id: "payment-processing",
      title: "Payment Solutions",
      description: "Accept payments faster with integrated payment processing and automated payment reminders.",
      icon: CreditCard,
      benefits: ["Online Payments", "Payment Reminders", "Late Fee Automation"],
      link: "/features/payments"
    },
    {
      id: "compliance-security",
      title: "Tax Compliance & Security",
      description: "Stay compliant with automated tax calculations and bank-level security for your financial data.",
      icon: Shield,
      benefits: ["Tax Compliance", "Data Encryption", "Audit Trail"],
      link: "/features/security"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20 text-primary">
            <Clock className="size-3 mr-1" />
            Save 10+ Hours Weekly
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Financial Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Powerful accounting and invoicing features designed specifically for small businesses and freelancers
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            
            return (
              <Card 
                key={feature.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                      <Icon className="size-7 text-primary" />
                    </div>
                    {feature.badge && (
                      <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20">
                        {feature.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                  
                  {/* Benefits List */}
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-accent mr-3 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Explore Feature Link */}
                  <Button 
                    variant="ghost" 
                    className="w-full group/btn justify-between hover:bg-primary/10 text-primary hover:text-primary"
                    asChild
                  >
                    <a href={feature.link}>
                      <span>Explore Feature</span>
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/30 transition-colors duration-300 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10">
          <Users className="size-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2 text-foreground">Ready to Transform Your Business?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of businesses already saving time and money with InvoicePro's comprehensive financial management solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
              Schedule Demo
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}