import NavBar from "./main-navbar";

const Hero = () => {
  return (
    <section id="hero">
      {/* content container */}
      <div className="max-w-6xl mx-auto p-10">
        <div className="flex justify-between">
          <img src="/images/logo.svg" alt="loopstudios logo" />
          <NavBar />
        </div>

        {/* message box */}

        <div className="border-2 border-white text-white uppercase my-32 max-w-lg p-4 text-4xl mx-auto md:text-6xl md:mx-0 md:p-10">
          Impresive experiences that deliver
        </div>
      </div>
    </section>
  );
};

export default Hero;
