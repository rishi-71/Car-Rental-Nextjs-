export default function Footer() {
  return (
    <footer className="bg-black text-white py-14">
      <div className="container-custom">
        
        <div className="grid md:grid-cols-4 gap-10">
          
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Car<span className="text-orange-500">Rental</span>
            </h2>

            <p className="text-gray-400 leading-7">
              Your trusted platform for renting luxury and affordable cars.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>About</li>
              <li>Cars</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Support
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>FAQs</li>
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Newsletter
            </h3>

            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-l-xl bg-white/10 border border-white/10 outline-none"
              />

              <button className="bg-orange-500 hover:bg-orange-600 transition px-5 rounded-r-xl">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500">
          © 2026 CarRental. All rights reserved.
        </div>
      </div>
    </footer>
  );
}