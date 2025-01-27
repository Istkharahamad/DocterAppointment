import { useState } from "react";
import { assets } from "../../assets/assets";

const MyProfile = () => {
  const [userdata, setUserdate] = useState({
    name: "Edword Vincent",
    image: assets.profile_pic,
    email: "Lucknow@gmail.com",
    phone: "+91(9792232538)",
    address: {
      line1: "Lucknow ",
      line2: "Lucknow Hazratgange",
    },
    gender: "Male",
    dob: "2000-01-20",
  });

  const [isEdit, setEdit] = useState(true);

  const handleSave = () => {
   
    setEdit(false); 
    console.log("User data saved:", userdata); 
  };

  return (
    <div className="max-w-lg flex flex-col gap-2 text-sm">
      <img className="w-36 rounded" src={userdata.image} alt="User Profile" />

      {isEdit ? (
        <input
          className="bg-gray-50 text-3xl font-medium max-w-60 mt-4"
          value={userdata.name}
          onChange={(e) =>
            setUserdate((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="font-medium text-3xl text-neutral-800 mt-4 ">
          {userdata.name}
        </p>
      )}

      <hr className="bg-zinc-400 h-[1px] border-none" />

      <div>
        <p className="text-nutral-500 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Email id:</p>
          <p className="text-blue-500">{userdata.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 max-w-52"
              value={userdata.phone}
              onChange={(e) =>
                setUserdate((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-400">{userdata.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <>
              <input
                className="bg-gray-50"
                onChange={(e) =>
                  setUserdate((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                value={userdata.address.line1}
                type="text"
              />
              <br />
              <input
                className="bg-gray-50"
                onChange={(e) =>
                  setUserdate((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                value={userdata.address.line2}
                type="text"
              />
            </>
          ) : (
            <p className="text-gray-500">
              {userdata.address.line1}
              <br />
              {userdata.address.line2}
            </p>
          )}
        </div>
      </div>

      <div>
        <p className="text-nutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
          <p className="font-medium">Gender</p>
          {isEdit ? (
            <select
              className="max-w-20 bg-gray-100"
              onChange={(e) =>
                setUserdate((prev) => ({ ...prev, gender: e.target.value }))
              }
              value={userdata.gender}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className="text-gray-400">{userdata.gender}</p>
          )}

          <p className="font-medium">Date of Birth</p>
          {isEdit ? (
            <input
              className="max-w-28 bg-gray-100"
              type="date"
              value={userdata.dob}
              onChange={(e) =>
                setUserdate((prev) => ({ ...prev, dob: e.target.value }))
              }
            />
          ) : (
            <p className="text-gray-400">{userdata.dob}</p>
          )}
        </div>
      </div>

      <div className="mt-10">
        {isEdit ? (
          <button className="border border-[#5f6FFF] px-8 py-2 rounded-full hover:bg-[#5f6FFF] hover:text-white transition-all " onClick={handleSave}>Save Information</button>
        ) : (
          <button className="border border-[#5f6FFF] px-8 py-2 rounded-full hover:bg-[#5f6FFF] hover:text-white transition-all  "  onClick={() => setEdit(true)}>Edit</button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
