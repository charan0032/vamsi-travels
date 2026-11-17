import Image from "next/image";






const banner1 = "/assets/banner/1.svg";
const banner2 = "/assets/banner/2.svg";
const banner3 = "/assets/banner/3.svg";
const banner4 = "/assets/banner/4.svg";

const Slider = () => {
  const slides = [
    {
      image: banner1,
    },
    {
      image: banner2,
    },
    {
      image: banner3,
    },
    {
      image: banner4,
    },
  ];

  return (
    <div className="carousel carousel-vertical rounded-box h-80 w-160 max-md:h-45 max-md:w-90">
      {slides.map((item, index) => {
        return (
          <div key={index} className="carousel-item h-full w-full">
            <Image unoptimized width={600} height={400}
              src={item.image}
              alt={`Vamsi Travels Kakinada travel offers ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
};

export default Slider;
