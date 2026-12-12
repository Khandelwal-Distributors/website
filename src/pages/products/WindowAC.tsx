import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import { Phone, ArrowLeft, Star, Zap, Home, Clock, Wrench, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import windowAc from "@/assets/window-ac.jpg";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const WindowAC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const products = [
    { name: "Carrier Estrella Neo", capacity: "1.5 Ton", rating: "3 Star", price: "₹25,000", features: ["Copper Condenser", "Auto Restart", "Sleep Mode"] },
    { name: "Godrej GWC 18UTC5", capacity: "1.5 Ton", rating: "5 Star", price: "₹28,000", features: ["Inverter Tech", "Anti-Bacterial", "Turbo Mode"] },
    { name: "Amstrad Window Pro", capacity: "1 Ton", rating: "2 Star", price: "₹18,000", features: ["UK Brand", "Quick Cooling", "Easy Install"] },
    { name: "Cruise Compact", capacity: "1 Ton", rating: "3 Star", price: "₹20,000", features: ["Compact Design", "Energy Saver", "Low Noise"] },
    { name: "Voltas Fixed Speed", capacity: "1.5 Ton", rating: "3 Star", price: "₹23,000", features: ["Indian Brand", "Reliable", "Service Support"] },
    { name: "Blue Star Window", capacity: "1 Ton", rating: "4 Star", price: "₹26,000", features: ["Premium Quality", "Durable", "Efficient Cooling"] }
  ];

  const benefits = [
    { icon: <Home className="h-6 w-6" />, title: "Space Saving", description: "Compact design perfect for small rooms and apartments" },
    { icon: <Zap className="h-6 w-6" />, title: "Easy Installation", description: "Simple window mounting, no complex piping required" },
    { icon: <Clock className="h-6 w-6" />, title: "Cost Effective", description: "Lower upfront cost compared to split ACs" },
    { icon: <Wrench className="h-6 w-6" />, title: "Low Maintenance", description: "Self-contained unit with minimal servicing needs" }
  ];

  const faqs = [
    { q: "What is a window AC and how is it different from split AC?", a: "A window AC houses the compressor, condenser and evaporator in a single unit fitted into a window or wall opening, unlike a split AC which has separate indoor and outdoor units connected by refrigerant piping. Window ACs are simpler and cheaper to install but need a suitable window/wall opening." },
    { q: "What tonnage window AC is right for my room size?", a: "As a guide: 1 ton for rooms up to 120 sq ft, and 1.5 ton for 120-180 sq ft rooms. Rooms with more sun exposure or occupants may need the next size up. We help calculate the right tonnage for your room." },
    { q: "Is window AC available in inverter technology now?", a: "Yes, inverter window ACs are now available and offer similar electricity savings to inverter split ACs, running the compressor at variable speed rather than fixed on/off cycles — a good budget-friendly option for efficient cooling." },
    { q: "What are the installation requirements for a window AC?", a: "You need a suitably sized window or wall opening with structural support for the unit's weight, proper slope for water drainage, and nearby electrical points. Installation is generally simpler and faster than split AC since there's no outdoor unit or long piping run." },
    { q: "Is window AC cheaper to buy and maintain than split AC?", a: "Yes, window ACs typically cost 15-25% less than an equivalent split AC and have lower installation costs since there's no outdoor unit or copper piping needed. Maintenance is also simpler as everything is in one accessible unit." },
    { q: "What warranty and service do you provide on window ACs?", a: "We provide free installation and standard manufacturer warranty (typically 1 year comprehensive, longer on the compressor), along with after-sales servicing across Bareilly, Pilibhit, Budaun and Shahjahanpur." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Window AC Price in Bareilly | Best Window Air Conditioners | Expert Installation</title>
        <meta name="description" content="Buy Window ACs in Bareilly, UP. Best prices on Carrier, Godrej, Amstrad window air conditioners. Free installation & service. Affordable cooling solutions for homes." />
        <meta name="keywords" content="window AC price Bareilly, window air conditioner Bareilly, cheap AC Bareilly, Carrier window AC, Godrej window AC, AC dealers Bareilly UP" />
        <meta property="og:title" content="Best Window AC Dealers in Bareilly | Affordable Air Conditioners" />
        <meta property="og:description" content="Shop quality window ACs in Bareilly. Best prices, expert installation, reliable service. Perfect for small rooms and budget-conscious buyers." />
        <meta property="og:type" content="product" />
        <meta property="og:image" content="/src/assets/window-ac.jpg" />
        <meta property="og:url" content="https://www.khandelwaldistributors.com/products/window-ac" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Window AC Dealers in Bareilly | Affordable Air Conditioners" />
        <meta name="twitter:description" content="Shop quality window ACs in Bareilly. Best prices, expert installation, reliable service. Perfect for small rooms and budget-conscious buyers." />
        <link rel="canonical" href="https://www.khandelwaldistributors.com/products/window-ac" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Window Air Conditioners",
            "category": "Air Conditioning",
            "description": "Affordable window ACs for homes and offices in Bareilly, UP",
            "brand": ["Carrier", "Godrej", "Amstrad", "Cruise", "Voltas", "Blue Star"],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.6",
              "reviewCount": "1247"
            },
            "offers": {
              "@type": "AggregateOffer",
              "lowPrice": "18000",
              "highPrice": "28000",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            },
            "provider": {
              "@type": "LocalBusiness",
              "name": "Khandelwal Distributors",
              "address": "G-35, MCI Plaza, Civil Lines, Bareilly, Uttar Pradesh, India",
              "telephone": "+917017497935"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": products.map((product, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Product",
                "name": product.name,
                "description": product.features.join(", "),
                "offers": {
                  "@type": "Offer",
                  "price": product.price.replace(/[^\d]/g, ''),
                  "priceCurrency": "INR",
                  "availability": "https://schema.org/InStock"
                }
              }
            }))
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(f => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
          })}
        </script>
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary/90 to-secondary/90 py-16" style={{ backgroundImage: "url('/src/assets/window-ac.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="container mx-auto px-4 lg:pl-12 xl:pl-16 relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <Link to="/products" className="text-white hover:text-accent-warm transition-colors">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Window Air Conditioners in Bareilly
              </h1>
            </div>
            <p className="text-xl text-white/90 max-w-3xl mb-8">
              Affordable window ACs for homes and offices in Bareilly, Uttar Pradesh.
              Compact design, easy installation, and reliable cooling at budget-friendly prices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="cta"
                size="lg"
                onClick={() => window.open('tel:+917017497935', '_self')}
              >
                <Phone className="h-5 w-5" />
                Get Best Price Quote
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-green-600 text-white border-green-600 hover:bg-green-700"
                onClick={() => window.open('https://wa.me/919084417884?text=Hello, I am interested in this product. Please share more details.', '_blank')}
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-primary mb-12">
              Why Choose Window Air Conditioners?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
                      {benefit.icon}
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                Best Window AC Models in Bareilly
              </h2>
              <p className="text-xl text-muted-foreground">
                Quality window ACs with professional installation and service support
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <img
                      src={windowAc}
                      alt={`${product.name} - Window Air Conditioner`}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-4 right-4 bg-accent-warm">
                      {product.rating}
                    </Badge>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg text-primary">{product.name}</CardTitle>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">{product.capacity}</span>
                      <span className="text-lg font-bold text-accent-warm">{product.price}</span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-2 mb-4">
                      {product.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => window.open('tel:+917017497935', '_self')}
                    >
                      <Phone className="h-4 w-4" />
                      Get Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Local Service Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-2xl p-8 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">
                Window AC Installation & Service in Bareilly
              </h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
                Expert window AC installation services across Bareilly district.
                Professional mounting, electrical connections, and post-installation support.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => window.open('tel:+917017497935', '_self')}
                >
                  <Phone className="h-5 w-5" />
                  Call: +91 7017497935
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-center text-primary mb-10">
              Frequently Asked Questions — Window AC
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-card border rounded-xl overflow-hidden">
                  <button
                    className="w-full text-left px-6 py-4 flex justify-between items-center gap-4 hover:bg-muted/40 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-foreground">{faq.q}</span>
                    {openFaq === i ? (
                      <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 text-muted-foreground leading-relaxed border-t">
                      <p className="pt-4">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Section */}
        <YouTubeVideos
          category="window-ac"
          title="Window AC Videos"
          description="Watch installation guides and reviews for window air conditioners."
        />
      </main>

      <Footer />
    </div>
  );
};

export default WindowAC;