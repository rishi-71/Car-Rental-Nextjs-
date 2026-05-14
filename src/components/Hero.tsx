export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
          alt="Luxury Car"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="relative container-custom min-h-screen flex items-center">
        
        <div className="max-w-2xl pt-24">
          
          <p className="text-orange-500 font-semibold mb-4 tracking-wider uppercase">
            Premium Car Rental
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Rent Your
            <span className="text-orange-500"> Dream Car </span>
            With Ease
          </h1>

          <p className="text-lg text-gray-300 leading-8 mb-10 max-w-xl">
            Choose from a wide range of luxury and affordable cars
            from trusted vendors near you.
          </p>

          <div className="flex items-center gap-5">
            
            <button className="bg-orange-500 hover:bg-orange-600 transition px-7 py-4 rounded-xl font-semibold text-lg">
              Explore Cars
            </button>

            <button className="border border-white/20 hover:bg-white/10 transition px-7 py-4 rounded-xl font-semibold text-lg">
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-3 gap-5 mt-16">
            
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl">
              <h2 className="text-3xl font-bold text-orange-500">
                150+
              </h2>

              <p className="text-gray-300 mt-2">
                Cars Available
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl">
              <h2 className="text-3xl font-bold text-orange-500">
                25+
              </h2>

              <p className="text-gray-300 mt-2">
                Trusted Vendors
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl">
              <h2 className="text-3xl font-bold text-orange-500">
                10K+
              </h2>

              <p className="text-gray-300 mt-2">
                Happy Customers
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}