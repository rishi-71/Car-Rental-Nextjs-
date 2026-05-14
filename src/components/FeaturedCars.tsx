import CarCard from "./CarCard";
import { cars } from "@/data/cars";

export default function FeaturedCars() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container-custom">
        
        <div className="text-center mb-16">
          
          <p className="text-orange-500 font-semibold uppercase tracking-widest mb-3">
            Featured Cars
          </p>

          <h2 className="text-5xl font-bold text-slate-900">
            Explore Our Top Cars
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {cars.map((car) => (
            <CarCard
              key={car.id}
              id = {car.id}
              name={car.name}
              price={car.price}
              image={car.image}
              type={car.type}
            />
          ))}
        </div>

        <div className="flex justify-center mt-14">
          
          <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition px-8 py-4 rounded-xl font-semibold">
            View All Cars
          </button>
        </div>
      </div>
    </section>
  );
}