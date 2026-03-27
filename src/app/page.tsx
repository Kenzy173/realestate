import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl font-['Plus_Jakarta_Sans'] antialiased tracking-tight shadow-[0_20px_40px_rgba(21,27,43,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
          <div className="flex items-center gap-12">
            <Link className="text-2xl font-black text-[#151b2b] tracking-tighter" href="#">
              Beehome
            </Link>
            <div className="hidden lg:flex items-center gap-8">
              <Link className="text-[#191c1e] font-medium hover:text-[#ffc329] transition-colors duration-300" href="#">
                Sell
              </Link>
              <Link className="text-[#151b2b] font-bold border-b-2 border-[#ffc329] pb-1" href="#">
                Buy
              </Link>
              <Link className="text-[#191c1e] font-medium hover:text-[#ffc329] transition-colors duration-300" href="#">
                Rent
              </Link>
              <Link className="text-[#191c1e] font-medium hover:text-[#ffc329] transition-colors duration-300" href="#">
                Find agent
              </Link>
              <Link className="text-[#191c1e] font-medium hover:text-[#ffc329] transition-colors duration-300" href="#">
                Manage rentals
              </Link>
              <Link className="text-[#191c1e] font-medium hover:text-[#ffc329] transition-colors duration-300" href="#">
                Advertise
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-2.5 rounded-full text-[#151b2b] font-semibold hover:bg-surface-container transition-all">
              Login
            </button>
            <button className="px-6 py-2.5 bg-[#ffc329] rounded-full text-[#151b2b] font-bold shadow-sm active:scale-95 duration-150 ease-in-out">
              List Your Property
            </button>
          </div>
        </div>
      </nav>
      <main className="pt-24">
        {/* Hero Section */}
        <section className="px-8 pt-12 pb-24 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-primary-container mb-12 leading-[0.9]">
            Find your home
          </h1>
          {/* Pill Search Bar */}
          <div className="max-w-3xl mx-auto mb-20">
            <div className="bg-surface-container-lowest p-2 rounded-full shadow-[0_20px_40px_rgba(21,27,43,0.08)] flex items-center">
              <div className="flex-1 flex items-center px-6 gap-3">
                <span className="material-symbols-outlined text-on-surface-variant">search</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-lg font-medium py-4 outline-none"
                  placeholder="Search address, city, ZIP..."
                  type="text"
                />
              </div>
              <button className="bg-primary-container text-white px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity">
                Search
              </button>
            </div>
          </div>
          {/* Hero Image */}
          <div className="relative w-full aspect-[21/9] rounded-lg overflow-hidden mb-8">
            <img
              alt="Modern Architecture"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIpUlVeIEN_D1OWHf6OLKjPrIQbjOm3E1zl20Q_-S_QTL96Kwk1ZuSvTANBkIBZ1dXUzk3yY1UGuHQRQR3kCA1N1hMXpjPP8YOTO3eUT24A3s0Ypoth8rsHpIHsllEoxnp42K2cUkYhYMDI64mAhbMgKeC_rWZLoYdPNHV-OVqBUuUmJQaPPS1TUKiWDCwkX9De2fOHy3-1GYr3sci220yaQySLqyN5SBoKcPYYziZGyRyajoSDpxdO9nzSYfH_t6zgbFiL5FEQd8"
            />
          </div>
          {/* Trustpilot Banner */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-8 border-y border-outline-variant/10">
            <div className="flex items-center gap-2">
              <span className="text-primary-container font-bold text-xl">Trustpilot</span>
              <div className="flex gap-1">
                <span className="material-symbols-outlined text-[#00b67a]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[#00b67a]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[#00b67a]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[#00b67a]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[#00b67a]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              </div>
            </div>
            <p className="text-on-surface-variant font-medium">4.8 out of 5 based on 2,500+ reviews</p>
            <div className="h-6 w-[1px] bg-outline-variant hidden md:block"></div>
            <div className="flex items-center gap-4 grayscale opacity-60">
              <span className="font-black text-xl italic">Forbes</span>
              <span className="font-black text-xl">REALTOR</span>
              <span className="font-black text-xl">Zillow</span>
            </div>
          </div>
        </section>
        {/* Popular Listings */}
        <section className="bg-surface-container-low py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div className="max-w-xl">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-on-surface-variant mb-4 block">
                  Handpicked for you
                </span>
                <h2 className="text-5xl font-extrabold tracking-tight text-primary-container">Popular listings</h2>
              </div>
              <Link className="group flex items-center gap-2 text-primary-container font-bold text-lg" href="#">
                View all listings
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Property Card 1 */}
              <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    alt="Oceanview Contemporary"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAS7DZe5YWcocCBEh07RV6nmrBm4zcjNyb7_1uK16fLsNT6mNL-Q8P4tuSxhabM_yKyjJF4aG9TXvJYBgdnrRmoYH2gnkHmvOLktyk3RYWQQi9TIU0A-H5pmbSGmrKwRvOmiDGPb1Z7aJAMXTRPVcklYNHzd66EXInKQgufPILm_ofoaVFnzTKUTLgoHwnmtSRuhBrYNmScCjtYYZTbotyaMhlUymkhG0q3rMrD4PW7f5aVaqw2snQMVE-G43Np69NJxLUgHTe2FAM"
                  />
                  <div className="absolute top-6 left-6 bg-secondary-container px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-container shadow-lg">
                    Featured
                  </div>
                  <div className="absolute bottom-6 left-6 bg-primary-container/90 backdrop-blur-md px-5 py-2 rounded-full text-white font-bold">
                    $3,250,000
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary-container mb-2">Oceanview Contemporary</h3>
                  <p className="text-on-surface-variant font-medium mb-6">Malibu, California</p>
                  <div className="flex gap-6 text-sm font-semibold text-on-surface-variant border-t border-outline-variant/10 pt-6">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bed</span> 5
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bathtub</span> 4
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">square_foot</span> 4,200 sqft
                    </span>
                  </div>
                </div>
              </div>
              {/* Property Card 2 */}
              <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    alt="The Glass Pavilion"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5g3n0ae2ndkvr4n8Hat49h_TUjDTfToCyrJ6xEYQpnlZJdIk9liOTEGjiUGdFLhJUV6OB4BpmjaQCgrY5oytseAA8eZ5deoOh19Aboo_EGGI9yn5PPgo-feMo4CcBdDHG_npN8CjgIzrie6wpoG1GG8ID8l10KfYEG8Kd9s7e0i0tSH73sZtBeoOh7OB2SOgzJbcmB9szPYntplpw4OCv9uQVxi3_pAhpKMT0CtEVYTtGud5Fz0_w6Sze-p-cFoRX6XJMtE8YwW0"
                  />
                  <div className="absolute bottom-6 left-6 bg-primary-container/90 backdrop-blur-md px-5 py-2 rounded-full text-white font-bold">
                    $1,890,000
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary-container mb-2">The Glass Pavilion</h3>
                  <p className="text-on-surface-variant font-medium mb-6">Austin, Texas</p>
                  <div className="flex gap-6 text-sm font-semibold text-on-surface-variant border-t border-outline-variant/10 pt-6">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bed</span> 3
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bathtub</span> 3
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">square_foot</span> 3,100 sqft
                    </span>
                  </div>
                </div>
              </div>
              {/* Property Card 3 */}
              <div className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    alt="Monolithic Retreat"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcz-L7Nh739jZodcCz-ocvhzInMjH7z9DqdHZI7gtOLZRoJ2XhrznWtlMzYWtQfhZX2Qr0HWnJJTJRa8Mgq4vwwQ8YcZ8BE8q1EbRL2JGN8y9JglSIt1Jw_Z3Oi6b5B_fQd_d3Vqf5yb-bRZZ-QFjyRDOokI5TU8CMXZIE3XLa-5MtSaVrI3my2zx3UtNTy0QqTgipARsd7oNuTMYWryDUvkTtimDAG4PepmFUL0YqKlCR4s7p9pyFSnrkt5OF8Ajh3qFcrEpDQug"
                  />
                  <div className="absolute bottom-6 left-6 bg-primary-container/90 backdrop-blur-md px-5 py-2 rounded-full text-white font-bold">
                    $2,400,000
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary-container mb-2">Monolithic Retreat</h3>
                  <p className="text-on-surface-variant font-medium mb-6">Boulder, Colorado</p>
                  <div className="flex gap-6 text-sm font-semibold text-on-surface-variant border-t border-outline-variant/10 pt-6">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bed</span> 4
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">bathtub</span> 4
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">square_foot</span> 3,850 sqft
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* How to sell your home */}
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-extrabold tracking-tight text-primary-container mb-6">How to sell your home</h2>
              <p className="text-xl text-on-surface-variant max-w-2xl mx-auto">
                Expert guidance every step of the way, from evaluation to the final signature.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-surface-container p-4 rounded-lg">
                <img
                  className="w-full aspect-video object-cover rounded-md mb-8"
                  alt="Professional Appraisal"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo-EwPI1NuZ82Mi0mZOPhHVaD7O4xeRGxTLz-LIuADDDzvht9oSf_1NyPnGAUTTFjMYR7vtUO3QB-Fobqr5hTuPAyz8JpVYCzGtQIuu6d1oJwC5Odkln3NWRv5aR8k5WqH6KYBfhzflD6iXfydxb9hJuH7sMDANgxFBZPrkW54jXJ-ed7oZf5_rKf7cCcO9td-g-L9B8IbXoaDgMF6ofYKydus7bJWs4OiUf_QIkXx6Sb201tYknctotPKXXS6szv-sVboovHiLxE"
                />
                <div className="px-4 pb-4">
                  <h4 className="text-xl font-bold text-primary-container mb-3">1. Professional Appraisal</h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Our experts provide a deep-market analysis to ensure your property is priced for maximum return.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container p-4 rounded-lg">
                <img
                  className="w-full aspect-video object-cover rounded-md mb-8"
                  alt="Editorial Marketing"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtoNTadBUyGN9vH_hS1fI0RLB3ymZKqdO6Ct6Dfmt5KyJm3hbXV8PeXWZoffXuKkST7UiMk8mIcj3v1JscLOlf_gpcgybhNFuYI_Oagvds-wCzpNLKaVNbpbsU13U-JKgnUM8ufP7h4tsZOJ87kM7K_eFn7rCR7OGDak4bQtzONy4YXPH6VYm2CjOmIAlKImS_N6zxiH0IgkNzm8BXwId9QmoDGVfWJ9ER97jFdkMRcOj1n1_LwbNQUy6CfaTPFNSuq4RD52_ND9s"
                />
                <div className="px-4 pb-4">
                  <h4 className="text-xl font-bold text-primary-container mb-3">2. Editorial Marketing</h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    We treat your home like a feature story with professional staging, photography, and cinematic video tours.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container p-4 rounded-lg">
                <img
                  className="w-full aspect-video object-cover rounded-md mb-8"
                  alt="Seamless Closing"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV6FAFFL7wwDjFjRPCtcfpj1Smi0BP102U5-TA4iyDCfJnq3cseugG_u0-6XI_M1JMgECj7HipQ5ihU3vbT5cR5hkvfg_PAJIDEGGy-o1LAVEBCsHagVKTBw4y2jxTrVKHJY1zMNyDBAwdIfaRMhGPImY7sB9TQE56MSdIIKhDzWV5v7YXUcdU7FwhXZY5ntWojgadvDce-OQERog-5F8FPcl1iKv5sKtPbmtW8zL7uillffZIc72DmHNP3FxvkcmiaIjHDiStnUo"
                />
                <div className="px-4 pb-4">
                  <h4 className="text-xl font-bold text-primary-container mb-3">3. Seamless Closing</h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Legal and financial documentation managed by our dedicated concierge team for a stress-free transition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Category Grid Section */}
        <section className="bg-primary-container py-32 px-8 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
              <div className="max-w-xl">
                <h2 className="text-5xl font-extrabold tracking-tight mb-6">Find exactly what you need</h2>
                <p className="text-on-primary-container text-lg">
                  Curated collections categorized by architectural style and lifestyle requirements.
                </p>
              </div>
              <button className="bg-secondary-container text-primary-container px-10 py-4 rounded-full font-bold">
                Browse All Categories
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group relative rounded-lg overflow-hidden h-[500px]">
                <img
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Houses"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv8kxLKOwi_4q2wkk3L62Veac4zfZAOSeeFtdD3tBblLMMUVW1pfi1DQJllwPaTWog8koanvK7-SduWMz5UgDWvD-FNzcTQGcGq_jPJG50mM7Hv-5odg4008QTE-4jkH6wtyP-S_rZxxz2G6apC9q93eNcPqWyj5Zd2sqHPUKNZ6Ppj_ltVj6PhmJ2QS4vlMr3I-hfrxnDx8xXDDvCrj3WlNTrwlpNCNFypA3Ol7VIxDzxdorSIh1kIGdOeM6QOtKWsapar2x5jXI"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-10 left-10">
                  <h4 className="text-3xl font-extrabold mb-2">Houses</h4>
                  <p className="text-on-primary-container font-medium">1,240+ Listings</p>
                </div>
              </div>
              <div className="group relative rounded-lg overflow-hidden h-[500px]">
                <img
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Apartments"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNtWhxCXH4fhTWvqQQsz05UHC4Ok6Z9iKAXIcKgVluaprHzdZR4KjFsXbdijUmojVqJ6o-oFMuAnk5VSBveyDIaOz-n2F6fZyICEJNOo6GLc49S1xKcYxo-8wnnJ1lfR_HBFJbGV9RNsy2armOaMca_LnYphWxC-GiV6zx8gifIp7VNGFQchWMqqoplcqJsU6THKVrBxjCKConATMKAjd8KClJ5WkHwHRraJ9NrAFg0FxlvPT8kVoT3bkg_GnunxdnrsiXF72V_ng"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-10 left-10">
                  <h4 className="text-3xl font-extrabold mb-2">Apartments</h4>
                  <p className="text-on-primary-container font-medium">3,580+ Listings</p>
                </div>
              </div>
              <div className="group relative rounded-lg overflow-hidden h-[500px]">
                <img
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Villas"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm6kY8fle4aaQtbW1ABHBXY2E2_7F8PelIxiwHFUO1If7pyzkddcMspl7ArtbmKwluMhPRB5A0O0CdN_aYaQJs8Fd-abnElytAZ-fvZh7SR770dfBWaBMw_m3zlMbakCaQiwO9-zpHwzs_VSS7pCh-YO-tGix7oPBDKy-bzFh-mYpEIcGhqoctoTcRO3sANGApdbZip73xo2RDDCYvf83fNsPTBhQ09g_wsg9yZhwD-S_xlSaDHFrFgA896XS01kDC0Dto_LyR4T0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-10 left-10">
                  <h4 className="text-3xl font-extrabold mb-2">Villas</h4>
                  <p className="text-on-primary-container font-medium">850+ Listings</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="py-24 px-8 border-b border-outline-variant/10">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-black text-primary-container mb-2">500M+</div>
              <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Annual Transactions</div>
            </div>
            <div>
              <div className="text-5xl font-black text-primary-container mb-2">43,652</div>
              <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Homes Sold</div>
            </div>
            <div>
              <div className="text-5xl font-black text-primary-container mb-2">150+</div>
              <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Expert Agents</div>
            </div>
            <div>
              <div className="text-5xl font-black text-primary-container mb-2">99.2%</div>
              <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Client Satisfaction</div>
            </div>
          </div>
        </section>
        {/* Testimonial */}
        <section className="py-40 px-8 text-center bg-surface-container-low">
          <div className="max-w-4xl mx-auto">
            <span
              className="material-symbols-outlined text-6xl text-secondary-container mb-12"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              format_quote
            </span>
            <blockquote className="text-4xl md:text-5xl font-bold leading-tight text-primary-container mb-12">
              "Beehome didn't just find us a house; they found us a lifestyle. Their editorial approach to listings helped
              us see the true soul of every property before we even stepped inside."
            </blockquote>
            <div className="flex flex-col items-center">
              <img
                className="w-16 h-16 rounded-full object-cover mb-4"
                alt="Pamela S."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR2pyJeDFZDMTPRPGZpNruoITLWVid0gt_KogGi-5u8jOhEJDgWR0BMiF0YQZ1kBg4Wln-NN6Z0yZLZHD91xlFE4QJ00XGc6N9ghms49MaBRE0Ov5Lu986rl5RgHHgtBsaf-0y-56mIXGLrEcCzCw1qOCRKPYj76h9J4bPNWIg2OSQq6QxaA2XqTucPI-6rJRsJ6PPVn6YsIMcgu9L3LMw-9Es7_ctJXY8ZtUrJoz2WhMTOenSqQ6MiKQsdWeuFuTbrAdNaimrUtE"
              />
              <p className="text-xl font-bold text-primary-container">Pamela S.</p>
              <p className="text-on-surface-variant font-medium">Verified Homeowner in Austin</p>
            </div>
          </div>
        </section>
        {/* Two-Column CTA Section */}
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Consultation Card */}
            <div className="bg-primary-container rounded-lg overflow-hidden flex flex-col md:flex-row text-white">
              <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-extrabold mb-6">Expert Consultation</h3>
                <p className="text-on-primary-container mb-8">
                  Speak with our senior advisors about your property goals and market opportunities.
                </p>
                <button className="bg-secondary-container text-primary-container font-bold px-8 py-4 rounded-full w-fit">
                  Book a Session
                </button>
              </div>
              <div className="w-full md:w-1/2 h-80 md:h-auto">
                <img
                  className="w-full h-full object-cover"
                  alt="Expert Consultation"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgxD4-DwH6T3x8bT7Xki5I6gtIqkIG8TsstxGqVzKkRUkZHPKUHvkUGsryczyWcaApxZS4ajSUYfi5e8I4D3b4T0-1BB3KFiluvun9by5aFpbxpVWrvI53CNqjcU_bXmD8iR-fLQFqRZO7tfPOYS9Qw2MFcJc48jJXjAeVa5wgJTt8JvgsLPub_qS45vyL4WOqGxe2nOMAp4dEKPsTblSKdLSu6xTWT7Xj6xZRM9yzxIyLcrH3Iof8LZPdie067-V35W3jsODkcRE"
                />
              </div>
            </div>
            {/* Mortgage Calculator Card */}
            <div className="bg-surface-container rounded-lg p-12 flex flex-col justify-center border border-outline-variant/10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">calculate</span>
                </div>
                <h3 className="text-3xl font-extrabold text-primary-container">Mortgage Calculator</h3>
              </div>
              <p className="text-on-surface-variant mb-10 text-lg">
                Estimate your monthly payments and explore financing options tailored to your profile.
              </p>
              <div className="space-y-6 mb-10">
                <div className="h-1.5 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-secondary-container"></div>
                </div>
                <div className="flex justify-between text-sm font-bold text-primary-container uppercase tracking-wider">
                  <span>Down Payment</span>
                  <span>$420,000 (20%)</span>
                </div>
              </div>
              <button className="w-full bg-primary-container text-white font-bold py-5 rounded-full text-lg">
                Calculate Monthly Payment
              </button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-[#f2f4f6] w-full pt-24 pb-12 font-['Plus_Jakarta_Sans'] text-sm tracking-wide leading-relaxed">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 px-12 max-w-7xl mx-auto">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-xl font-bold uppercase tracking-widest text-[#151b2b] mb-8">Beehome</div>
            <p className="text-on-surface-variant max-w-xs mb-8">
              Redefining real estate through editorial excellence and architectural appreciation.
            </p>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-[#c6c6cd] hover:text-[#151b2b] cursor-pointer transition-all">
                social_leaderboard
              </span>
              <span className="material-symbols-outlined text-[#c6c6cd] hover:text-[#151b2b] cursor-pointer transition-all">
                photo_camera
              </span>
              <span className="material-symbols-outlined text-[#c6c6cd] hover:text-[#151b2b] cursor-pointer transition-all">
                alternate_email
              </span>
            </div>
          </div>
          <div>
            <h5 className="font-bold text-[#151b2b] uppercase tracking-widest mb-8">Product</h5>
            <ul className="space-y-4 text-[#c6c6cd]">
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Listings
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Sellers
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Buyers
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Rentals
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-[#151b2b] uppercase tracking-widest mb-8">Company</h5>
            <ul className="space-y-4 text-[#c6c6cd]">
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  About Us
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Press
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Careers
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Investors
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-[#151b2b] uppercase tracking-widest mb-8">Support</h5>
            <ul className="space-y-4 text-[#c6c6cd]">
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Help Center
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Safety
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-[#151b2b] uppercase tracking-widest mb-8">Contacts</h5>
            <ul className="space-y-4 text-[#c6c6cd]">
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  hello@beehome.co
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  +1 (800) 555-0199
                </Link>
              </li>
              <li>
                <Link className="hover:text-[#151b2b] transition-all" href="#">
                  New York, NY
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-24 pt-12 border-t border-outline-variant/10 text-center text-[#c6c6cd]">
          © 2024 Beehome. All rights reserved. Editorial Real Estate Excellence.
        </div>
      </footer>
    </>
  );
}