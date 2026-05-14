import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { cars } from "@/data/cars";

export default function CarsPage() {
  return (
    <>
      <Navbar />

      <section className="pt-32 pb-20 bg-slate-50 min-h-screen">
        
        <div className="container-custom">
          
          <div className="mb-14">
            
            <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
              Available Cars
            </p>

            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Browse All Cars
            </h1>

            <p className="text-gray-600 text-lg max-w-2xl">
              Explore luxury, sports, and affordable cars
              available for rent from trusted vendors.
            </p>
          </div>

          {/* Search Bar */}

          <div className="bg-white p-5 rounded-2xl shadow-sm mb-12">
            
            <input
              type="text"
              placeholder="Search your dream car..."
              className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-orange-500"
            />
          </div>

          {/* Cars Grid */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {cars.map((car) => (
              <CarCard
                key={car.id}
                id ={car.id}
                name={car.name}
                price={car.price}
                image={car.image}
                type={car.type}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}