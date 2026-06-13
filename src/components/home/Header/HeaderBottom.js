import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { FaSearch, FaUser, FaCaretDown, FaShoppingCart } from "react-icons/fa";
import { FiUser, FiHeart, FiSettings, FiLogOut, FiShoppingBag, FiGrid } from "react-icons/fi";
import Flex from "../../designLayouts/Flex";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { paginationItems } from "../../../constants";

const HeaderBottom = () => {
  const products = useSelector((state) => state.orebiReducer.products);
  const [show, setShow] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const navigate = useNavigate();
  const categoryRef = useRef();
  const userRef = useRef();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setShow(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUser(false);
      }
    };
    document.body.addEventListener("click", handleOutsideClick);
    return () => {
      document.body.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    const filtered = paginationItems.filter((item) =>
      item.productName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchQuery]);

  const categories = [
    { name: "Accessories", icon: <FiShoppingBag /> },
    { name: "Furniture", icon: <FiGrid /> },
    { name: "Electronics", icon: <FiShoppingBag /> },
    { name: "Clothes", icon: <FiShoppingBag /> },
    { name: "Bags", icon: <FiShoppingBag /> },
    { name: "Home appliances", icon: <FiGrid /> },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: "easeOut",
        staggerChildren: 0.04,
        delayChildren: 0.05
      }
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: { duration: 0.15, ease: "easeIn" }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full bg-neutral-100/50 backdrop-blur-sm border-b border-neutral-200/60 sticky top-16 z-40 py-3">
      <div className="max-w-container mx-auto px-4">
        <Flex className="flex flex-col lg:flex-row items-center justify-between gap-4 w-full">
          {/* Categories Button & Dropdown */}
          <div ref={categoryRef} className="relative z-50">
            <button
              onClick={() => setShow(!show)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200/80 shadow-sm text-neutral-800 hover:text-black font-medium text-sm transition-all duration-200 hoverEffect active:scale-95"
            >
              <HiOutlineMenuAlt4 className="w-4 h-4" />
              <span>Shop by Category</span>
              <FaCaretDown className={`w-3 h-3 transition-transform duration-300 ${show ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {show && (
                <motion.ul
                  variants={menuVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute left-0 mt-2 bg-white/95 backdrop-blur-md border border-neutral-200/80 w-60 rounded-2xl p-2 shadow-xl flex flex-col gap-0.5"
                >
                  {categories.map((cat, idx) => (
                    <motion.li
                      variants={itemVariants}
                      key={idx}
                      onClick={() => setShow(false) & navigate(`/shop?category=${cat.name.toLowerCase()}`)}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl cursor-pointer transition-all duration-200"
                    >
                      <span className="text-neutral-400 group-hover:text-black transition-colors">{cat.icon}</span>
                      <span>{cat.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-[600px] group">
            <div className="relative flex items-center bg-white border border-neutral-200/80 hover:border-neutral-300 focus-within:border-black rounded-full px-5 py-2.5 shadow-sm transition-all duration-200">
              <input
                className="flex-1 bg-transparent outline-none text-sm text-neutral-800 placeholder:text-neutral-400 font-normal"
                type="text"
                onChange={handleSearch}
                value={searchQuery}
                placeholder="Search premium products..."
              />
              <FaSearch className="w-4 h-4 text-neutral-400 group-focus-within:text-black transition-colors" />
            </div>

            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="w-full bg-white/95 backdrop-blur-md border border-neutral-200/85 mt-2 rounded-2xl max-h-96 absolute left-0 z-50 overflow-y-auto shadow-2xl p-2 flex flex-col gap-1"
                >
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((item) => (
                      <div
                        onClick={() =>
                          navigate(
                            `/product/${item.productName
                              .toLowerCase()
                              .split(" ")
                              .join("")}`,
                            {
                              state: {
                                item: item,
                              },
                            }
                          ) & setSearchQuery("")
                        }
                        key={item._id}
                        className="flex items-center gap-3 p-2 hover:bg-neutral-50 rounded-xl cursor-pointer transition-all duration-200"
                      >
                        <img className="w-14 h-14 object-cover rounded-lg border border-neutral-100" src={item.img} alt="productImg" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-neutral-800 truncate">
                            {item.productName}
                          </p>
                          <p className="text-xs text-neutral-500 truncate">{item.des}</p>
                          <p className="text-xs font-bold text-neutral-800 mt-0.5">
                            ${item.price}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-neutral-500 text-center py-4">No products found</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile & Cart */}
          <div className="flex gap-4 items-center">
            {/* User Profile Panel */}
            <div ref={userRef} className="relative z-50">
              <button
                onClick={() => setShowUser(!showUser)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-neutral-200/50 transition-all duration-200 active:scale-95 text-neutral-700 hover:text-black"
              >
                <div className="w-7 h-7 rounded-full bg-neutral-200 flex items-center justify-center text-xs text-neutral-600 font-bold border border-neutral-300">
                  U
                </div>
                <FaCaretDown className={`w-3 h-3 transition-transform duration-300 ${showUser ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {showUser && (
                  <motion.ul
                    variants={menuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-2 bg-white/95 backdrop-blur-md border border-neutral-200/80 w-52 rounded-2xl p-2 shadow-xl flex flex-col gap-0.5"
                  >
                    {/* User profile header */}
                    <div className="px-3 py-2 mb-1 border-b border-neutral-100">
                      <p className="text-xs text-neutral-400">Signed in as</p>
                      <p className="text-sm font-semibold text-neutral-800 truncate">Guest User</p>
                    </div>

                    <Link to="/signin" onClick={() => setShowUser(false)}>
                      <li className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl cursor-pointer transition-all duration-200">
                        <FiUser className="w-4 h-4 text-neutral-400" />
                        <span>Login</span>
                      </li>
                    </Link>
                    <Link to="/signup" onClick={() => setShowUser(false)}>
                      <li className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl cursor-pointer transition-all duration-200">
                        <FiUser className="w-4 h-4 text-neutral-400" />
                        <span>Sign Up</span>
                      </li>
                    </Link>
                    <li className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-xl cursor-pointer transition-all duration-200">
                      <FiSettings className="w-4 h-4 text-neutral-400" />
                      <span>Settings</span>
                    </li>
                    <li className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl cursor-pointer transition-all duration-200">
                      <FiLogOut className="w-4 h-4 text-red-400" />
                      <span>Logout</span>
                    </li>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Button */}
            <Link to="/cart">
              <button className="relative p-2.5 rounded-full hover:bg-neutral-200/50 text-neutral-700 hover:text-black transition-all duration-200 active:scale-95">
                <FaShoppingCart className="w-5 h-5" />
                <span className="absolute top-0.5 right-0.5 text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full bg-neutral-900 text-white border-2 border-neutral-100">
                  {products.length > 0 ? products.length : 0}
                </span>
              </button>
            </Link>
          </div>
        </Flex>
      </div>
    </div>
  );
};

export default HeaderBottom;
