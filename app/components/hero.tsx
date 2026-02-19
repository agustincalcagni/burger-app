import Image from "next/image";
import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section className="pt-16 overflow-x-hidden">
      <div className="grid grid-cols-2 rounded-2xl h-100 bg-orange-700 bg-linear-to-t from-black via-black/25 to-transparent">
        <div className="bg-black border-b-2 border-amber-700 rounded-3xl p-8 m-8 text-wrap overflow-hidden">
          <div className="relative flex justify-center">
            <Image
              src="/assets/burger_logo_transparent.webp"
              width={300}
              height={300}
              alt="burger"
            />
          </div>
        </div>
        <div className="bg-stone-800/50 backdrop-blur-lg  rounded-3xl p-8 m-8 text-wrap overflow-hidden">
          <div className="w-full h-full p-4 space-y-2">
            <h2 className="text-orange-100/85 text-shadow-lg text-shadow-amber-700 font-extrabold text-2xl">
              CHEESE BURGER
            </h2>
            <p className="text-orange-100/85 text-shadow-lg text-shadow-black font-extrabold">
              Esta belleza cuenta con un medallón de carne de 100 grs y doble
              queso cheddar por cada medallón.
              <p>Puede ser simple, doble o triple.</p>
              <p>¡No te la pierdas!</p>
            </p>
            <div className="flex justify-end">
              <Button />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
