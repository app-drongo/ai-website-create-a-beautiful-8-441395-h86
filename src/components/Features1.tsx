// Features1 Component
// Generated: 2025-08-30T10:40:41.146Z
// Template: features-c001
// Context: Product
// Position: pages.1.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Calculator, 
  Shield, 
  Smartphone, 
  Clock, 
  BarChart3, 
  FileText,
  CreditCard,
  Users,
  Receipt
} from "lucide-react"

export default function Features1() {
  const features = [
    {
      icon: FileText,
      title: "Professional Invoicing",
      description: "Create stunning, branded invoices in seconds with customizable templates and automated numbering.",
      badge: "Core Feature"
    },
    {
      icon: Calculator,
      title: "Automated Calculations",
      description: "Smart tax calculations, discounts, and totals with multi-currency support for global businesses.",
      badge: "Automation"
    },
    {
      icon: Receipt,
      title: "Expense Tracking",
      description: "Capture receipts instantly, categorize expenses automatically, and track every business cost.",
      badge: "Management"
    },
    {
      icon: BarChart3,
      title: "Financial Reporting",
      description: "Generate comprehensive P&L statements, cash flow reports, and tax-ready summaries instantly.",
      badge: "Analytics"
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Accept payments faster with integrated payment gateways and automated payment reminders.",
      badge: "Payments"
    },
    {
      icon: Clock,
      title: "Time Tracking",
      description: "Track billable hours seamlessly and convert time entries directly into professional invoices.",
      badge: "Productivity"
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your financial data is protected with 256-bit SSL encryption and SOC 2 compliance.",
      badge: "Security"
    },
    {
      icon: Smartphone,
      title: "Mobile Accounting",
      description: "Manage your finances on-the-go with our fully-featured mobile app for iOS and Android.",
      badge: "Mobility"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Invite your accountant or team members with role-based permissions and real-time sync.",
      badge: "Collaboration"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20 text-primary">
            InvoicePro Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete Financial Management
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Built for Your Business
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to streamline invoicing, track expenses, and manage your finances 
            like a pro. Designed specifically for small businesses and freelancers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-secondary/10 text-secondary">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your financial management?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Start 30-Day Free Trial
            </button>
            <button className="px-6 py-3 border border-primary/20 rounded-lg font-medium hover:bg-primary/5 hover:border-primary/40 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}