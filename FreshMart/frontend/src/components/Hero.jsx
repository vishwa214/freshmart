function Hero() {
return (
<section
className="py-24 text-center text-white bg-cover bg-center"
style={{
backgroundImage:
"linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1542838132-92c53300491e')",
}}
> <h1 className="text-5xl md:text-6xl font-bold">
Fresh From Farm To Home </h1>

  <p className="mt-6 text-xl">
    Fresh vegetables, leafy greens and frozen foods delivered daily.
  </p>

  <button className="mt-8 bg-white text-green-700 font-semibold px-8 py-3 rounded-lg hover:bg-green-100">
    Shop Now
  </button>
</section>


);
}

export default Hero;
