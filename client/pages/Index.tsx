import { Button } from "@/components/ui/button";
import { CheckIcon, ChevronLeft, ChevronRight, Twitter, Facebook, Instagram, Github, Dribbble, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-startup-dark">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-startup-dark overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/747520dbb59c212726036a39d69f3e441beba42e?width=2800" 
            alt="Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        
        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-4 sm:px-6 lg:px-[115px] py-6 lg:py-8">
          {/* Logo */}
          <div className="text-white font-bold text-xl sm:text-2xl tracking-tight">
            Startup 3
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a href="#" className="text-white/30 hover:text-white text-lg font-medium transition-colors">Home</a>
            <a href="#features" className="text-white hover:text-white/80 text-lg font-medium transition-colors">Features</a>
            <a href="#pricing" className="text-white hover:text-white/80 text-lg font-medium transition-colors">Pricing</a>
            <a href="#blog" className="text-white hover:text-white/80 text-lg font-medium transition-colors">Blog</a>
            <div className="flex items-center space-x-4 ml-6">
              <Dribbble className="w-5 h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              <div className="w-5 h-5 text-white hover:text-white/80 cursor-pointer transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-startup-dark/95 backdrop-blur-sm z-20 px-4 py-6">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-white/70 hover:text-white text-lg font-medium transition-colors py-2">Home</a>
              <a href="#features" className="text-white hover:text-white/80 text-lg font-medium transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#pricing" className="text-white hover:text-white/80 text-lg font-medium transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <a href="#blog" className="text-white hover:text-white/80 text-lg font-medium transition-colors py-2">Blog</a>
              <div className="flex items-center space-x-4 pt-4 border-t border-white/20">
                <Dribbble className="w-5 h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <div className="w-5 h-5 text-white hover:text-white/80 cursor-pointer transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-[115px] pt-16 sm:pt-20 pb-24 sm:pb-32 min-h-screen">
          {/* Logo Badge */}
          <div className="flex items-center justify-center mb-8 sm:mb-12">
            <div className="text-white font-bold text-xl sm:text-2xl tracking-tight">
              Startup 3
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-white font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight sm:leading-tight lg:leading-[86px] tracking-tight mb-6 sm:mb-8 max-w-4xl px-2">
            Forget About Code
          </h1>

          {/* Subheading */}
          <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-relaxed mb-12 sm:mb-16 max-w-4xl opacity-90 px-2">
            Startup Framework gives you complete freedom over your creative process — you don't have to think about any technical aspects. There are no limits and absolutely no coding.
          </p>

          {/* CTA Button */}
          <Button size="lg" className="bg-startup-secondary hover:bg-startup-secondary/90 text-white font-medium text-base sm:text-lg px-8 sm:px-12 py-4 sm:py-6 h-auto rounded-full">
            Create an Account
          </Button>

          {/* Navigation Arrows - Hidden on mobile */}
          <div className="hidden sm:flex items-center justify-between w-full max-w-6xl mt-16 sm:mt-20">
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-white/30 cursor-pointer hover:text-white transition-colors" />
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-white cursor-pointer hover:text-white/80 transition-colors" />
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center space-x-2 sm:space-x-3 mt-12 sm:mt-8">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white/30 rounded-full"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white/30 rounded-full"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white/30 rounded-full"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Our Happy Clients Section */}
      <section id="testimonials" className="bg-startup-heading py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-[215px]">
          <h2 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl tracking-tight mb-12 sm:mb-16 text-center sm:text-left">
            Our Happy Clients
          </h2>
          
          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Testimonial 1 */}
            <div className="bg-transparent border-2 border-white/15 rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
              <div className="flex-shrink-0 self-start sm:self-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-400 rounded-lg overflow-hidden mx-auto sm:mx-0">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" alt="Rayhan Curran" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium leading-relaxed mb-4 sm:mb-6">
                  Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support
                </p>
                <p className="text-white/30 text-xs sm:text-sm font-bold uppercase tracking-widest">
                  Rayhan Curran
                </p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-transparent border-2 border-white/15 rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
              <div className="flex-shrink-0 self-start sm:self-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-400 rounded-lg overflow-hidden mx-auto sm:mx-0">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face" alt="Kayley Frame" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium leading-relaxed mb-4 sm:mb-6">
                  As a business targeting high net worth individuals, we were looking for a slick, cool and mini-malistic design for our website
                </p>
                <p className="text-white/30 text-xs sm:text-sm font-bold uppercase tracking-widest">
                  Kayley Frame
                </p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Testimonial 3 */}
            <div className="bg-transparent border-2 border-white/15 rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
              <div className="flex-shrink-0 self-start sm:self-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-400 rounded-lg overflow-hidden mx-auto sm:mx-0">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" alt="Gene Whitfield" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium leading-relaxed mb-4 sm:mb-6">
                  The most important part of the Startup Framework is the samples
                </p>
                <p className="text-white/30 text-xs sm:text-sm font-bold uppercase tracking-widest">
                  Gene Whitfield
                </p>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-transparent border-2 border-white/15 rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
              <div className="flex-shrink-0 self-start sm:self-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-400 rounded-lg overflow-hidden mx-auto sm:mx-0">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face" alt="Allan Kim" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white text-sm sm:text-base lg:text-lg font-medium leading-relaxed mb-4 sm:mb-6">
                  I've built my website with Startup just in one day, and it was ready-to-go.
                </p>
                <p className="text-white/30 text-xs sm:text-sm font-bold uppercase tracking-widest">
                  Allan Kim
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Last Works Section */}
      <section id="works" className="bg-startup-dark py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-[215px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 sm:mb-16 gap-4">
            <h2 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl tracking-tight">
              Last works
            </h2>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 text-sm sm:text-base">
              View all Works
            </Button>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Work 1 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-6">
                <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop" alt="Mozart Project" className="w-full h-48 sm:h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="text-center">
                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">
                  UI KIT
                </p>
                <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium">
                  Mozart Project
                </h3>
              </div>
            </div>

            {/* Work 2 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-6">
                <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop" alt="Startup Framework 2.0" className="w-full h-48 sm:h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="text-center">
                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">
                  FRAMEWORK
                </p>
                <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium">
                  Startup Framework 2.0
                </h3>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Work 3 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-6">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop" alt="From the Sky" className="w-full h-48 sm:h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="text-center">
                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">
                  PHOTOS
                </p>
                <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium">
                  From the Sky
                </h3>
              </div>
            </div>

            {/* Work 4 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-6">
                <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop" alt="Air Forces" className="w-full h-48 sm:h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="text-center">
                <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">
                  PICTURES
                </p>
                <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium">
                  Air Forces
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Startup Crew Section */}
      <section id="team" className="bg-startup-dark py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-[115px]">
          <div className="mb-12 sm:mb-16 text-center sm:text-left">
            <h2 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl tracking-tight mb-6 sm:mb-8">
              Startup Crew
            </h2>
            <p className="text-white text-sm sm:text-base lg:text-lg xl:text-xl font-medium leading-relaxed max-w-4xl mx-auto sm:mx-0">
              The most important part of the Startup Framework is the samples. The samples form a set of 25 usable pages you can use as is or you can add new blocks from UI Kit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-12">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" alt="Leah Salomon" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium mb-1 sm:mb-2">Leah Salomon</h3>
              <p className="text-white text-sm sm:text-base lg:text-lg mb-4 sm:mb-6">UI Designer</p>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <Dribbble className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face" alt="Colin Timmons" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium mb-1 sm:mb-2">Colin Timmons</h3>
              <p className="text-white text-sm sm:text-base lg:text-lg mb-4 sm:mb-6">UX Designer</p>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <Dribbble className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face" alt="Miguel Osborne" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium mb-1 sm:mb-2">Miguel Osborne</h3>
              <p className="text-white text-sm sm:text-base lg:text-lg mb-4 sm:mb-6">Front-end Developer</p>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                <div className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.311-.623-.311-1.544c0-1.448.84-2.529 1.887-2.529.89 0 1.317.668 1.317 1.468 0 .895-.57 2.233-.864 3.472-.246 1.04.522 1.887 1.55 1.887 1.86 0 3.291-1.96 3.291-4.789 0-2.503-1.8-4.253-4.365-4.253-2.975 0-4.72 2.233-4.72 4.546 0 .9.347 1.864.78 2.388.085.104.098.195.072.301-.079.329-.254 1.018-.289 1.161-.045.186-.147.225-.339.136-1.264-.588-2.055-2.434-2.055-3.916 0-3.196 2.323-6.134 6.696-6.134 3.514 0 6.25 2.505 6.25 5.852 0 3.493-2.201 6.301-5.258 6.301-1.027 0-1.991-.534-2.319-1.17l-.625 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </div>
                <div className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.6 0H2.4C1.08 0 0 1.08 0 2.4v19.2C0 22.92 1.08 24 2.4 24h19.2c1.32 0 2.4-1.08 2.4-2.4V2.4C24 1.08 22.92 0 21.6 0zM7.2 20.4H3.6V9.6h3.6v10.8zM5.4 7.92c-1.2 0-2.16-.96-2.16-2.16s.96-2.16 2.16-2.16 2.16.96 2.16 2.16-.96 2.16-2.16 2.16zM20.4 20.4h-3.6v-5.4c0-1.32-.24-3-2.04-3-2.04 0-2.4 1.56-2.4 2.88v5.52H8.8V9.6h3.36v1.44h.04c.48-.84 1.56-1.68 3.24-1.68 3.48 0 4.08 2.28 4.08 5.28v6.72z"/>
                  </svg>
                </div>
                <Github className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-2xl mx-auto">
            {/* Team Member 4 */}
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face" alt="Taylor Simon" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium mb-1 sm:mb-2">Taylor Simon</h3>
              <p className="text-white text-sm sm:text-base lg:text-lg mb-4 sm:mb-6">Product Manager</p>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Team Member 5 */}
            <div className="text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face" alt="Steven MacAlister" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-medium mb-1 sm:mb-2">Steven MacAlister</h3>
              <p className="text-white text-sm sm:text-base lg:text-lg mb-4 sm:mb-6">Copyrighter</p>
              <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans & Pricing Section */}
      <section id="pricing" className="bg-startup-dark py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-[115px]">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl tracking-tight mb-6 sm:mb-8">
              Plans & Pricing
            </h2>
            <p className="text-white text-sm sm:text-base lg:text-lg xl:text-xl font-medium leading-relaxed max-w-3xl mx-auto px-4">
              Startup Framework is free forever — you only pay for custom domain hosting or to export your site.
            </p>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-transparent border-2 border-white/20 rounded-lg p-6 sm:p-8 text-center">
              <div className="mb-6 sm:mb-8">
                <h3 className="text-white text-xl sm:text-2xl font-medium mb-4 sm:mb-6">Starter</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">9.99</span>
                  <span className="text-white text-base sm:text-lg ml-1">$</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12 text-left sm:text-center">
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>2 GB of space</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>14 days of backups</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Social integrations</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Client billing</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Remote access</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Custom domain</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>24 hours support</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Admin tools</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Collaboration tools</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>User management</span>
                </div>
              </div>

              <Button variant="outline" className="w-full border-white/30 text-white hover:bg-white/10 rounded-full py-4 sm:py-6 text-sm sm:text-base">
                Get Started
              </Button>
            </div>

            {/* Professional Plan */}
            <div className="bg-transparent border-2 border-white/20 rounded-lg p-6 sm:p-8 text-center relative">
              <div className="mb-6 sm:mb-8">
                <h3 className="text-white text-xl sm:text-2xl font-medium mb-4 sm:mb-6">Professional</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">19.99</span>
                  <span className="text-white text-base sm:text-lg ml-1">$</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12 text-left sm:text-center">
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>2 GB of space</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>14 days of backups</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Social integrations</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Client billing</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Remote access</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Custom domain</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>24 hours support</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Admin tools</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>Collaboration tools</span>
                </div>
                <div className="flex items-center text-white/70 text-sm sm:text-base">
                  <div className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                  <span>User management</span>
                </div>
              </div>

              <Button className="w-full bg-startup-tertiary hover:bg-startup-tertiary/90 text-white rounded-full py-4 sm:py-6 text-sm sm:text-base">
                Get Started
              </Button>
            </div>

            {/* Team Plan */}
            <div className="bg-transparent border-2 border-white/20 rounded-lg p-6 sm:p-8 text-center">
              <div className="mb-6 sm:mb-8">
                <h3 className="text-white text-xl sm:text-2xl font-medium mb-4 sm:mb-6">Team</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">49.99</span>
                  <span className="text-white text-base sm:text-lg ml-1">$</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12 text-left sm:text-center">
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>2 GB of space</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>14 days of backups</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Social integrations</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Client billing</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Remote access</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Custom domain</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>24 hours support</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Admin tools</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>Collaboration tools</span>
                </div>
                <div className="flex items-center text-white text-sm sm:text-base">
                  <CheckIcon className="w-3 h-3 mr-3 sm:mr-4 flex-shrink-0" />
                  <span>User management</span>
                </div>
              </div>

              <Button variant="outline" className="w-full border-white/30 text-white hover:bg-white/10 rounded-full py-4 sm:py-6 text-sm sm:text-base">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-startup-dark py-8 sm:py-12 border-t border-white/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-[115px]">
          <div className="flex flex-col lg:flex-row items-center justify-between mb-6 sm:mb-8 space-y-6 lg:space-y-0">
            <div className="text-white font-bold text-xl sm:text-2xl tracking-tight">
              Startup 3
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8">
              <a href="#" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Tour</a>
              <a href="#features" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Features</a>
              <a href="#pricing" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Pricing Plans</a>
              <a href="#works" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Our Works</a>
              <a href="#" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Brands</a>
              <a href="#" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Contacts</a>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors" />
              <div className="w-4 h-4 sm:w-5 sm:h-5 text-white hover:text-white/80 cursor-pointer transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="border-t border-white/30 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4 sm:space-x-6">
                <a href="#" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Privacy Policy</a>
                <a href="#" className="text-white hover:text-white/80 transition-colors text-sm sm:text-base">Terms</a>
              </div>
              <p className="text-white text-center sm:text-right text-sm sm:text-base">
                © 2017 Designmodo. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
