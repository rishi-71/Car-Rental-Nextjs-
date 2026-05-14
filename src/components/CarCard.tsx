import Link from "next/link";
interface CarCardProps {
  id : number;
  name: string;
  price: number;
  image: string;
  type: string;
}

export default function CarCard({
    id,
  name,
  price,
  image,
  type,
}: CarCardProps) {
  return (
    <Link href={`/cars/${id}`}>
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300">
      
      <div className="relative">
        
        <img
          src={image}
          alt={name}
          className="h-64 w-full object-cover"
        />

        <span className="absolute top-4 right-4 bg-orange-500 text-white text-sm px-4 py-1 rounded-full">
          {type}
        </span>
      </div>

      <div className="p-6">
        
        <div className="flex items-center justify-between mb-5">
          
          <h2 className="text-2xl font-bold">
            {name}
          </h2>

          <button className="text-gray-400 text-xl">
            ♡
          </button>
        </div>

        <div className="flex items-center justify-between">
          
          <p className="text-gray-600">
            <span className="text-3xl font-bold text-orange-500">
              ${price}
            </span>
            /day
          </p>

          <button className="bg-black hover:bg-gray-900 transition text-white px-5 py-3 rounded-xl font-medium">
            Rent Now
          </button>
        </div>
      </div>
    </div>
    </Link>
  );
}