import { doctors } from "../assets/assets";
import { Appcontext } from "./Appcontext";

const Appcontextprovider = ({ children }) => {
  const currencySymbole = "$";

  const value = {
    doctors,
    currencySymbole,
  };
  return (
    <Appcontext.Provider value={value}>
      {children}
    </Appcontext.Provider>
  );
};

export default Appcontextprovider;
