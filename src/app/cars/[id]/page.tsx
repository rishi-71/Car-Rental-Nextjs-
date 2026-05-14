import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cars } from "@/data/cars";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CarDetailsPage({
  params,
}: PageProps) {

  const { id } = await params;

  const car = cars.find(
    (c) => c.id === Number(id)
  );

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Car Not Found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <section className="pt-32 pb-20 bg-slate-50 min-h-screen">
        
        <div className="container-custom">
          
          <Link
            href="/cars"
            className="inline-block mb-8 text-orange-500 font-semibold"
          >
            ← Back to Cars
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
              />
            </div>

            <div>
              
              <span className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full text-sm font-semibold">
                {car.type}
              </span>

              <h1 className="text-5xl font-bold mt-6 mb-6">
                {car.name}
              </h1>

              <p className="text-gray-600 text-lg leading-8 mb-8">
                {car.description}
              </p>

              <div className="grid grid-cols-2 gap-5 mb-10">
                
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <p className="text-gray-500 mb-2">Brand</p>
                  <h3 className="text-xl font-bold">
                    {car.brand}
                  </h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <p className="text-gray-500 mb-2">Fuel</p>
                  <h3 className="text-xl font-bold">
                    {car.fuel}
                  </h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <p className="text-gray-500 mb-2">Transmission</p>
                  <h3 className="text-xl font-bold">
                    {car.transmission}
                  </h3>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <p className="text-gray-500 mb-2">Seats</p>
                  <h3 className="text-xl font-bold">
                    {car.seats}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between">
                
                <div>
                  <p className="text-gray-500">
                    Price Per Day
                  </p>

                  <h2 className="text-5xl font-bold text-orange-500">
                    ${car.price}
                  </h2>
                </div>

                <button className="bg-black hover:bg-gray-900 transition text-white px-8 py-4 rounded-2xl text-lg font-semibold">
                  Rent Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}