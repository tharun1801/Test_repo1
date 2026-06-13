import React, { useEffect, useState } from "react";
import { BsGridFill } from "react-icons/bs";
import { ImList } from "react-icons/im";
import { FiChevronDown } from "react-icons/fi";

const ProductBanner = ({ itemsPerPageFromBanner }) => {
  const [girdViewActive, setGridViewActive] = useState(true);
  const [listViewActive, setListViewActive] = useState(false);

  useEffect(() => {
    const gridView = document.querySelector(".gridView");
    const listView = document.querySelector(".listView");

    const onGridClick = () => {
      setListViewActive(false);
      setGridViewActive(true);
    };

    const onListClick = () => {
      setGridViewActive(false);
      setListViewActive(true);
    };

    if (gridView) gridView.addEventListener("click", onGridClick);
    if (listView) listView.addEventListener("click", onListClick);

    return () => {
      if (gridView) gridView.removeEventListener("click", onGridClick);
      if (listView) listView.removeEventListener("click", onListClick);
    };
  }, []);

  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm">
      {/* View Options */}
      <div className="flex items-center gap-2">
        <button
          className={`w-10 h-10 rounded-xl text-base flex items-center justify-center cursor-pointer transition-all duration-200 gridView ${
            girdViewActive
              ? "bg-neutral-900 text-white shadow-md shadow-black/10"
              : "bg-neutral-50 text-neutral-500 hover:text-black hover:bg-neutral-100"
          }`}
        >
          <BsGridFill className="w-4 h-4" />
        </button>
        <button
          className={`w-10 h-10 rounded-xl text-sm flex items-center justify-center cursor-pointer transition-all duration-200 listView ${
            listViewActive
              ? "bg-neutral-900 text-white shadow-md shadow-black/10"
              : "bg-neutral-50 text-neutral-500 hover:text-black hover:bg-neutral-100"
          }`}
        >
          <ImList className="w-4 h-4" />
        </button>
      </div>

      {/* Select Controls */}
      <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
        {/* Sort select */}
        <div className="flex items-center gap-2 text-sm text-neutral-500 relative">
          <label className="font-medium">Sort by:</label>
          <div className="relative">
            <select
              id="sort"
              className="w-40 sm:w-48 appearance-none bg-neutral-50 border border-neutral-200 text-neutral-800 font-medium py-2 px-4 pr-10 rounded-xl outline-none focus:border-neutral-900 transition-colors cursor-pointer text-sm"
            >
              <option value="Best Sellers">Best Sellers</option>
              <option value="New Arrival">New Arrival</option>
              <option value="Featured">Featured</option>
              <option value="Final Offer">Final Offer</option>
            </select>
            <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
          </div>
        </div>

        {/* Limit select */}
        <div className="flex items-center gap-2 text-sm text-neutral-500 relative">
          <label className="font-medium">Show:</label>
          <div className="relative">
            <select
              onChange={(e) => itemsPerPageFromBanner(+e.target.value)}
              id="limit"
              className="w-20 appearance-none bg-neutral-50 border border-neutral-200 text-neutral-800 font-medium py-2 px-4 pr-8 rounded-xl outline-none focus:border-neutral-900 transition-colors cursor-pointer text-sm"
            >
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="36">36</option>
              <option value="48">48</option>
            </select>
            <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductBanner;
