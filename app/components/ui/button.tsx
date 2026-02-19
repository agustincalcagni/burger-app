import { Bike } from "lucide-react";

export const Button = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-end gap-6">
      <a
        href="/pedidos"
        className="group relative inline-flex items-center gap-2 w-50 md:w-64 text-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg overflow-hidden cursor-pointer"
        style={{ willChange: "transform" }}
      >
        <span className="relative z-10 flex items-center gap-2 text-xs md:text-base">
          Hacer <span>Pedido</span>
          <Bike className="w-5 h-5 group-hover:translate-x-25 transition-transform duration-2000" />
        </span>
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </a>

      {/* <a
        href="#proyectos"
        className="group relative inline-flex items-center gap-2 w-50 md:w-64 text-center justify-center px-8 py-4 bg-transparent border-2 border-foreground/20 dark:border-foreground/20 text-foreground font-semibold rounded-lg overflow-hidden cursor-pointer hover:border-primary/50"
        style={{ willChange: "transform" }}
      >
        <span className="relative z-10 text-xs md:text-base">
          Ver Proyectos
        </span>
        <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </a> */}
    </div>
  );
};
