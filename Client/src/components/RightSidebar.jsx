import { useContext, useEffect, useState } from "react";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";

const RightSidebar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [msgImages, setMsgImages] = useState([]);

  useEffect(() => {
    setMsgImages(messages.filter((msg) => msg.image).map((msg) => msg.image));
  }, [messages]);

  if (!selectedUser) return null;

  return (
    <div className="bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll max-md:hidden flex flex-col justify-between p-5">
      <div>
        <div className="pt-8 flex flex-col items-center gap-2 text-xs font-light mx-auto">
          <img
            src={selectedUser?.profilePic || "https://via.placeholder.com/80"}
            alt=""
            className="w-20 h-20 rounded-full object-cover"
          />
          <h1 className="text-xl font-medium flex items-center gap-2 mt-2">
            {onlineUsers.includes(selectedUser._id) && (
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
            )}
            {selectedUser.fullName}
          </h1>
          <p className="text-center text-gray-300">{selectedUser.bio}</p>
        </div>

        <hr className="border-[#ffffff30] my-6" />

        <div className="text-xs">
          <p className="font-medium mb-3">Media</p>
          <div className="max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-3 opacity-90">
            {msgImages.map((url, index) => (
              <div
                key={index}
                onClick={() => window.open(url)}
                className="cursor-pointer rounded overflow-hidden"
              >
                <img src={url} alt="" className="w-full h-20 object-cover rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => logout()}
        className="mt-6 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-sm font-light py-2 px-10 rounded-full cursor-pointer mx-auto"
      >
        Logout
      </button>
    </div>
  );
};

export default RightSidebar;