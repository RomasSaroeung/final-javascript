import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { CiUser } from "react-icons/ci";
import { IoIosSearch } from "react-icons/io";
import { useState } from "react";
import { IoMenu, IoClose, IoCartOutline } from "react-icons/io5";

export default function Nav() {
  const [menu, setMenu] = useState(true);
  const [search, setSearch] = useState(true);
  // const [cart, setCart] = useState(true);
  const [account, setAccount] = useState(true);
  const [count, setCount] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isEditing, setIsEditing] = useState(false); 
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    avatar: "",
  });
  const [inputUser, setInputUser] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputPass, setInputPass] = useState("");
  const [preview, setPreview] = useState(null);
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setProfile((prev) => ({ ...prev, avatar: URL.createObjectURL(file) }));
    setPreview(URL.createObjectURL(file));
  };

  const handleLogin = () => {
    if (inputUser && inputPass) {
      setProfile((prev) => ({
        ...prev,
        username: inputUser,
        email: "",
      }));
      setIsLoggedIn(true);
      setAccount(true);
      setInputUser("");
      setInputPass("");
    }
  };

  const handleSignUp = () => {
    if (inputUser && inputEmail && inputPass) {
      setProfile((prev) => ({
        ...prev,
        username: inputUser,
        email: inputEmail,
      }));  
      setIsLoggedIn(true);
      setAccount(true);
      setInputUser("");
      setInputEmail("");
      setInputPass("");
      setPreview(null);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfile({
      username: "",
      email: "",
      avatar: "",
    });
    setAccount(true);
    setIsEditing(false);
  };
  const handleSaveEdit = () => {
    setProfile((prev) => ({
      ...prev,
      username: inputUser || prev.username,
      email: inputEmail || prev.email,
      avatar: preview || prev.avatar,
    }));
    setIsEditing(false);
    setInputUser("");
    setInputEmail("");
    setPreview(null);
  };



  return (
    <div>
      {/* Big */}
      <nav className="bg-white max-w-full h-[80px] hidden lg:flex justify-center items-center shadow-xl">
        {/* Logo */}
        <div className="w-[30%] flex justify-center">
          <HashLink smooth to="/#slide" className="flex items-center gap-2">
            <div className="w-[80px] h-[80px] overflow-hidden">
              <img
                src="/Logo/AppAnh.png"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold font-josefinsans pt-8">
              AppAnh
            </h1>
          </HashLink>
        </div>

        {/* Menu */}
        <div className="w-[40%] flex justify-center">
          <ul className="flex gap-10">
            <li className="text-xl duration-150 cursor-pointer hover:text-gray-500">
              <HashLink smooth to="/#brand">
                Brand
              </HashLink>
            </li>

            <li className="text-xl duration-150 cursor-pointer hover:text-gray-500">
              <HashLink smooth to="/#new">
                New
              </HashLink>
            </li>

            <li className="text-xl duration-150 cursor-pointer hover:text-gray-500">
              <HashLink smooth to="/about">
                About
              </HashLink>
            </li>

            <li className="text-xl duration-150 cursor-pointer hover:text-gray-500">
              <HashLink smooth to="/#contact">
                Contact
              </HashLink>
            </li>
          </ul>
        </div>

        {/* Random */}
        <div className="w-[30%] flex justify-center gap-10">
          <div
            onClick={() => setSearch(!search)}
            className="text-xl font-semibold hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
          >
            <IoIosSearch size={25} />
          </div>

          {/* Search Open */}
          <div
            className={`bg-white flex flex-col justify-center items-center fixed top-0 left-0 z-[99] shadow-md w-[80%] md:w-[40%] h-[100vh] transition-all duration-150 ${
              search ? "-translate-x-full" : "translate-x-0"
            }`}
          >
            <div className="text-3xl">Looking for something?</div>
            {/* Search */}
            <div className="w-full flex justify-center p-10">
              <input
                type="text"
                placeholder="Search..."
                className="w-[500px] px-4 py-2 outline-none shadow-xl border-b-2 border-black"
              />
            </div>
            <div className="flex flex-col justify-center">
              <ul>
                <li className="font-bold border-b-2 b">POPULAR NOW</li>

                <li onClick={() => setSearch(!search)} className="pt-2">
                  <span className="hover:font-semibold cursor-pointer">
                    MEN
                  </span>
                </li>

                <li onClick={() => setSearch(!search)} className="pt-2">
                  <span className="hover:font-semibold cursor-pointer">
                    WOMEN
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Close Search */}
          <div
            onClick={() => setSearch(!search)}
            className={`fixed top-0 right-0 z-[99] w-[20%] md:w-[60%] h-[100vh] cursor-pointer ${
              search ? "translate-x-full" : "translate-x-0"
            }`}
          ></div>

          <div
            onClick={() => setCart(!cart)}
            className="text-xl font-semibold hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
          >
            <Link to={"/cart"}>
              <IoCartOutline size={25} />
            </Link>
          </div>
          
            {/* Account */}
          <div
            onClick={() => setAccount(!account)}
            className="text-xl hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
          >
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt="avatar"
                className="w-8 h-8 rounded-full border"
              />
            ) : (
              <CiUser size={25} />
            )}
            {isLoggedIn && (
              <span className="text-base font-semibold">
                {profile.username}
              </span>
            )}
          </div>
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="text-sm bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
            >
              Logout
            </button>
          )}
        </div>
      </nav>

          {/* Account Open */}
          <div
            className={`bg-white rounded-tl-full rounded-br-full flex flex-col justify-center items-center fixed z-[100] shadow-md w-[8 font-josefinsans0%] md:w-[50%] h-[auto] p-8 transition-all duration-300 ${
              account
                ? "hidden"
                : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-100 scale-100"
            }`}
          >
            {!isLoggedIn ? (
          <>
            {isSignUp ? (
               <>
                <h2 className=" text-3xl font-bold mb-4">Sign Up</h2>
                <input
                  type="text"
                  placeholder="Username"
                  value={inputUser}
                  onChange={(e) => setInputUser(e.target.value)}
                  className="sm:w-[80%] lg:w-[50%] mb-2 px-4 py-2 border font-josefinsans border-gray-300 rounded-md shadow-md outline-none placeholder-gray-400"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                  className="sm:w-[80%] lg:w-[50%] mb-2 px-4 py-2 border font-josefinsans border-gray-300 rounded-md shadow-md outline-none placeholder-gray-400"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={inputPass}
                  onChange={(e) => setInputPass(e.target.value)}
                  className="sm:w-[80%] lg:w-[50%] mb-2 px-4 py-2 border font-josefinsans border-gray-300 rounded-md shadow-md outline-none placeholder-gray-400"
                />
                <div className="lg:w-[50%] mb-2 px-4 py-2">
                  <label className="block mb-1 font-semibold">
                    Upload Profile Picture
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full"
                  />
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="mt-1 w-10 h-10 rounded-full border object-cover"
                    />
                  )}
                </div>
                <button
                  onClick={handleSignUp}
                  className="px-3 py-1 mb-1 bg-black text-white rounded-full hover:bg-gray-800"
                >
                  Create Account
                </button>
                <p className="mt-1">
                  Already have an account?{" "}
                  <span
                    className="text-gray-500 hover:underline cursor-pointer"
                    onClick={() => setIsSignUp(false)}
                  >
                    Login
                  </span>
                </p>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold mb-4">Login</h1>
                <input
                  type="text"
                  placeholder="Username"
                  value={inputUser}
                  onChange={(e) => setInputUser(e.target.value)}
                  className="w-[80%] mb-2 px-4 py-2 border rounded-md"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={inputPass}
                  onChange={(e) => setInputPass(e.target.value)}
                  className="w-[80%] mb-4 px-4 py-2 border rounded-md"
                />
                <button
                  onClick={handleLogin}
                  className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800"
                >
                  Login
                </button>
                <p className="mt-2">
                  Don’t have an account?{" "}
                  <span
                    className="text-gray-500 hover:underline cursor-pointer"
                    onClick={() => setIsSignUp(true)}
                  >
                    Sign Up
                  </span>
                </p>
              </>
            )}
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4">My Profile</h1>

            {isEditing ? (
              <>
                <input
                  type="text"
                  placeholder="Username"
                  value={inputUser || profile.username}
                  onChange={(e) => setInputUser(e.target.value)}
                  className="sm:w-[80%] lg:w-[50%] mb-2 px-4 py-2 border font-josefinsans border-gray-300 rounded-md shadow-md outline-none placeholder-gray-400"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={inputEmail || profile.email}
                  onChange={(e) => setInputEmail(e.target.value)}
                  className="sm:w-[80%] lg:w-[50%] mb-2 px-4 py-2 border font-josefinsans border-gray-300 rounded-md shadow-md outline-none placeholder-gray-400"
                />
                <div className="lg:w-[50%] mb-2 px-4 py-2">
                  <label className="block mb-2 font-semibold">
                    Change Profile Picture
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full"
                  />
                  <img
                    src={preview || profile.avatar}
                    alt="Preview"
                    className="mt-2 w-20 h-20 rounded-full border object-cover"
                  />
                </div>
                <button
                  onClick={handleSaveEdit}
                  className="px-6 py-2 bg-green-500 text-white rounded-full hover:bg-green-800"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <img
                  src={profile.avatar || "https://via.placeholder.com/100"}
                  alt="avatar"
                  className="w-20 h-20 rounded-full mb-3 border"
                />
                <p className="text-lg font-semibold">{profile.username}</p>
                <p className="text-gray-600">{profile.email}</p>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-800"
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-6 py-2 bg-gray-700 text-white rounded-full hover:bg-black"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Overlay */}
      <div
        onClick={() => setAccount(true)}
        className={`fixed top-0 left-0 z-[90] w-full h-[100vh] bg-black/50 ${
          account ? "hidden" : "block"
        }`}
      ></div>
    


      {/* Small */}
      <nav className="bg-white w-full h-[80px] shadow-xl lg:hidden flex justify-center items-center">
        {/* Logo */}
        <div className="w-[50%] h-full flex justify-start items-center px-4">
          <HashLink smooth to="/#slide" className="flex items-center gap-2">
            <div className="w-[60px] h-[60px] lg:w-[80px] lg:h-[80px] overflow-hidden">
              <img
                src="/Logo/AppAnh.png"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold font-josefinsans pt-5 lg:pt-8">
              AppAnh
            </h1>
          </HashLink>
        </div>

        <div className="w-[50%] h-full flex justify-end items-center px-4">
          <div
            onClick={() => setSearch(!search)}
            className="text-xl pr-5 font-semibold hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
          >
            <IoIosSearch size={25} />
          </div>
          {/* Search Open */}
          <div
            className={`bg-white flex flex-col justify-center items-center fixed top-0 left-0 z-[99] shadow-md w-[70%] md:w-[40%] h-[100vh] transition-all duration-150 ${
              search ? "-translate-x-full" : "translate-x-0"
            }`}
          >
            <div className="text-3xl text-center text-wrap">
              Looking for something?
            </div>
            {/* Search */}
            <div className="w-full flex justify-center p-10">
              <input
                type="text"
                placeholder="Search..."
                className="w-[200px] sm:w-[300px] lg:w-[500px] px-4 py-2 outline-none shadow-xl border-b-2 border-black"
              />
            </div>
            <div className="flex flex-col justify-center">
              <ul>
                <li className="font-bold border-b-2 b">POPULAR NOW</li>
                <li className="pt-2">
                  <span className="hover:font-semibold cursor-pointer">
                    MEN
                  </span>
                </li>
                <li className="pt-2">
                  <span className="hover:font-semibold cursor-pointer">
                    WOMEN
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Close Search */}
          <div
            onClick={() => setSearch(!search)}
            className={`fixed top-0 right-0 z-[99] w-[30%] md:w-[60%] h-[100vh] cursor-pointer ${
              search ? "translate-x-full" : "translate-x-0"
            }`}
          ></div>

          <div
            onClick={() => setCart(!cart)}
            className="text-2xl pr-5 font-semibold hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
          >
            <Link to={"/cart"}>
              <IoCartOutline size={25} />
            </Link>
          </div>

          <div
            className="cursor-pointer hover:text-gray-400"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <IoMenu size={30} /> : <IoClose size={30} />}
          </div>
        </div>

        {/* Open Slide */}
        <div
          className={`bg-white fixed top-0 left-0 z-[99] shadow-md w-[80%] md:w-[40%] h-[100vh] transition-all duration-150 ${
            menu ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          {/* Logo */}
          <div className="w-full h-[80px] border-b mb-2">
            <div
              onClick={() => setMenu(!menu)}
              className="w-full h-full flex justify-start items-center px-4"
            >
              <HashLink smooth to="/#slide" className="flex items-center gap-2">
                <div className="w-[60px] h-[60px] lg:w-[80px] lg:h-[80px] overflow-hidden">
                  <img
                    src="/Logo/AppAnh.png"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h1 className="text-2xl md:text-4xl font-bold font-josefinsans pt-5 lg:pt-8">
                  AppAnh
                </h1>
              </HashLink>
            </div>
          </div>

          {/* Menu */}
          <div className="flex justify-start px-4 pb-2">
            <ul className="flex flex-col">
              <li
                onClick={() => setMenu(!menu)}
                className="text-2xl pb-2 duration-150 cursor-pointer hover:text-gray-500"
              >
                <HashLink smooth to="/#brand">
                  Brand
                </HashLink>
              </li>
              <li
                onClick={() => setMenu(!menu)}
                className="text-2xl pb-2 duration-150 cursor-pointer hover:text-gray-500"
              >
                <HashLink smooth to="/#new">
                  New
                </HashLink>
              </li>
              <li
                onClick={() => setMenu(!menu)}
                className="text-2xl pb-2 duration-150 cursor-pointer hover:text-gray-500"
              >
                <HashLink smooth to="/about">
                  About
                </HashLink>
              </li>
              <li
                onClick={() => setMenu(!menu)}
                className="text-2xl pb-2 duration-150 cursor-pointer hover:text-gray-500"
              >
                <HashLink smooth to="/#contact">
                  Contact
                </HashLink>
              </li>
            </ul>
          </div>
          {/* Random */}
          <div className="flex justify-start gap-5 px-4">
            <div
              onClick={() => {
                setMenu(!menu);
                setAccount(!account);
              }}
              className="text-2xl font-semibold hover:text-gray-500 duration-150 cursor-pointer flex gap-5 items-center justify-center"
            >
              <CiUser size={25} />
            </div>
          </div>
        </div>
        {/* Close Slide */}
        <div
          onClick={() => setMenu(!menu)}
          className={`fixed top-0 right-0 z-[99] w-[20%] md:w-[60%] h-[100vh] cursor-pointer ${
            menu ? "translate-x-full" : "translate-x-0"
          }`}
        ></div>
      </nav>
    </div>
  );
}
