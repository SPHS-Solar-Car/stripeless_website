import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/sections/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TIERS = {
  bronze: {
    name: "Bronze",
    price: "$500+",
    color: "from-amber-600 to-amber-800",
    benefits: [
      "Tax Deduction",
      "Car Updates via Newsletter",
      "Logo on Website",
    ],
  },
  silver: {
    name: "Silver",
    price: "$1,000+",
    color: "from-gray-400 to-gray-600",
    benefits: [
      "Tax Deduction",
      "Car Updates via Newsletter",
      "Logo on Website",
      "Featured in our Newsletter",
      "Social Media Recognition",
    ],
  },
  gold: {
    name: "Gold",
    price: "$3,000+",
    color: "from-yellow-400 to-yellow-600",
    benefits: [
      "Tax Deduction",
      "Car Updates via Newsletter",
      "Logo on Website",
      "Featured in our Newsletter",
      "Social Media Recognition",
      "Name on Team Trailer",
      "Logo on Banner",
      "Logo on Team Apparel",
    ],
  },
  platinum: {
    name: "Platinum",
    price: "$5,000+",
    color: "from-gray-300 to-gray-500",
    benefits: [
      "Tax Deduction",
      "Car Updates via Newsletter",
      "Logo on Website",
      "Featured in our Newsletter",
      "Social Media Recognition",
      "Name on Team Trailer",
      "Logo on Banner",
      "Logo on Team Apparel",
      "Name on Car",
      "Media Coverage",
      "Priority Placement and Sizing of Logo on Car",
    ],
  },
  diamond: {
    name: "Diamond",
    price: "$10,000+",
    color: "from-cyan-300 to-cyan-500",
    benefits: [
      "Tax Deduction",
      "Car Updates via Newsletter",
      "Logo on Website",
      "Featured in our Newsletter",
      "Social Media Recognition",
      "Name on Team Trailer",
      "Logo on Banner",
      "Logo on Team Apparel",
      "Name on Car",
      "Media Coverage",
      "Priority Placement and Sizing of Logo on Car",
      "Dedicated Paragraph on Website",
      "Media Mentions",
    ],
  },
};

const SponsorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sponsorship Tiers</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Support our solar car team and gain visibility for your brand
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {Object.entries(TIERS).map(([key, tier]) => (
            <Card key={key} className="relative overflow-hidden flex flex-col">
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${tier.color}`} />

              <CardHeader className="text-center pt-8">
                <div className={`text-3xl font-bold bg-gradient-to-r ${tier.color} bg-clip-text text-transparent mb-2`}>
                  {tier.name}
                </div>
                <CardTitle className="text-2xl">{tier.price}</CardTitle>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 flex-1">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => navigate("/contact")}
                  className="w-full bg-foreground text-background hover:bg-foreground/90"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Us to Sponsor
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto text-center space-y-4">
          <p className="text-muted-foreground">
            All sponsorships are tax-deductible. Interested in sponsoring or have questions about a custom package?
          </p>
          <Button onClick={() => navigate("/contact")} size="lg" className="bg-foreground text-background hover:bg-foreground/90">
            <Mail className="h-4 w-4 mr-2" />
            Get in Touch
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SponsorPage;
