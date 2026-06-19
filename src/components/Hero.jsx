import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      className="relative h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 h-full flex items-center justify-center">
  <div className="text-center text-white px-4">
          

          <p className="text-2xl mb-8">
  Plan Better. Achieve More.
</p>

          <p className="italic text-white/90 mb-8">
            "Success is the sum of small efforts repeated day in and day out."
          </p>

          
        </div>
      </div>
    </section>
  );
}

export default Hero;