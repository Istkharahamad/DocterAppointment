import { Link } from "react-router-dom";
import { specialityData } from "../../assets/assets";

const Speciality = () => {
  return (
    <div
     
      className="flex flex-col items-center gap-4 py-16 text-gray-800">
      <h1 className="text-3xl font-medium ">Find by Speciality</h1>
      <p className="sm:w-1/2 text-center text-sm">
        Simply brower thought our extensive list of trusted docters,schedule
        your appointment
      </p>
      <div className="flex sm:justify-center gap-4 pt-5 w-full overflow-scroll ">
        {specialityData.map((item, index) => {
          return (
            <Link
              onClick={() => scrollTo(0, 0)}
              className="flex flex-col items-center text-xl cursor-pointer flex-shrink-0 hover:translate-y-[10px] transition-all duration-500 "
              key={index}
              to={`/doctor/${item.speciality}`}>
              <img className="w-16 sm:w-24 mb-2" src={item.image} />
              <p>{item.speciality}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Speciality;
