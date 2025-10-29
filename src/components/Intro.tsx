import Image from "next/image";
import MainImage from "../assets/main.png";
import Logo1 from "../assets/logo.png";

export default function Intro() {
  return (
    <section className="relative w-full mt-0">
      {/* 🏞️ Full-width hero image */}
      <div className="relative w-full h-[350px] sm:h-[450px] md:h-[550px] overflow-hidden">
        <Image
          src={MainImage}
          alt="公司主图"
          fill
          priority
          className="object-cover object-center"
        />

        {/* 🏢 Centered overlay content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30">
          <Image
            src={Logo1}
            alt="公司 Logo"
            width={70}
            height={70}
            className="mb-3"
          />
     <div style={{  paddingLeft: "10vw"}}>
  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-xl text-center">
    武汉市筑波科技有限责任公司
  </h1>
  <p className="text-sm sm:text-base md:text-lg drop-shadow-md mt-2 tracking-wide text-center">
    WUHAN ZHUBO TECHNOLOGY CO., LTD
  </p>
</div>

        </div>
      </div>
    </section>
  );
}
