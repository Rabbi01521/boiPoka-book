import bannerImg from "../../assets/Banner-1.png";

const Banner = () => {
  return (
    <div className="max-w-[1200px] mx-auto ">
      <div className="py-13 grid md:grid-cols-2 justify-around items-center bg-[#4948482f] rounded-2xl my-16">
        <div className="px-9 mx-auto">
          <h2 className="lg:text-5xl md:text-4xl text-4xl font-bold mb-8">
            Books to freshen up <br /> your bookshelf
          </h2>
          <button className="btn btn-success text-white">View The List</button>
        </div>
        <div className="text-center mx-auto">
          <img className="" src={bannerImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
