import "./css/header.css";

const Header = () => {
  return (
    <>
<header className="bg-cover bg-no-repeat h-227.5 bg-[url('/public/group-5.png'),url('/public/bg.png')] relative">
        <div className="container">
          <div className="flex justify-between items-center">
            <img src="/public/Logo (4).png" alt="" />
            <ul className="flex gap-12">
              <li className="flex gap-1.25 justify-between items-center text-center"><div>Home </div><img src="/public/arrow.png" alt=""/> </li>
              
              <li className="flex gap-1.25 justify-between items-center text-center"><div>About </div><img src="/public/arrow.png" alt=""/>  </li>
              <li className="flex gap-1.25 justify-between items-center text-center"><div>Service</div> <img src="/public/arrow.png" alt=""/></li>
              <li className="flex gap-1.25 justify-between items-center text-center"><div>Portfolio</div>  <img src="/public/arrow.png" alt=""/></li>
              <li className="flex gap-1.25 justify-between items-center text-center"><div>Blog </div><img src="/public/arrow.png" alt=""/> </li>
            </ul>
            <button className="bg-[#8454F5] rounded-[18px] text-white">Contact Us</button>
          </div>
          <div className="h-209 flex justify-center items-center">
            <div className="relative flex flex-col gap-15">
              <img className="absolute -top-27.5 left-0" src="/public/vector-501.png" alt="" />
            <h1 className="font-extrabold w-116 text-[64px] text-[#1D354F]">Discover Our New Apps</h1>
            <p className="w-110.75 font-normal text-[18px] leading-[200%] text-[#29313D]">Jolly good excuse my french boot super my good sir cup of
char richard about chinwag.</p>
<button className="bg-[#6A55EA] rounded-[20px] text-[white] pt-5">Get a quote</button>
</div>
          </div>
        </div>
        <img className="absolute left-32.5 top-53" src="/public/rectaingle-left.png" alt="" />
        <img className="absolute right-32.5 top-53" src="/public/ractangle-right.png" alt="" />
        <img className="absolute right-22.5 top-127" src="/public/ractangle-right-2.png" alt="" />
        <img className="absolute left-33 top-29.5" src="/public/left-hand.png" alt="" />
        <img className="absolute right-13 top-25.75" src="/public/right-hand.png" alt="" />
      </header>
    </>
  );
};

export default Header;
