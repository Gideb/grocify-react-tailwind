import grocery from "../assets/images/grocery-image.png";

const Hero = () => {
  return (
    <div className="text-white mt-48 max-w-xl">
      <h1 className="text-6xl font-semibold leading-normal">
        Groceries <br /> delivery in <span className="font-light">15 mins</span>
      </h1>

      <p>
        Grocify offers a wide range of products, including fresh products,
        meats, dairy, baked goods and non-perishable items
      </p>

      <div className="mt-10">
        <a
          href="/"
          className="bg-yellow-300 rounded-3xl py-3 px-8 font-bold inline-block mr-4 hover:bg-transparent duration-300 border border-transparent hover:border-yellow-300"
        >
          Order Now
        </a>
        <a class="" href="/">
          Download App{" "}
          <span class="text-lg inline-block rotate-90">&#10148;</span>
        </a>
      </div>
      <img
        src={grocery}
        alt=""
        className="w-full xl:w-1/2 absolute bottom-0 right-20"
      />
    </div>
  );
};

export default Hero;
