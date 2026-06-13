import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import ProductInfo from "../../components/pageProps/productDetails/ProductInfo";
import Product from "../../components/home/Products/Product";
import { SplOfferData } from "../../constants";
import { motion, AnimatePresence } from "framer-motion";
import { FiTruck, FiRotateCcw, FiShield, FiCheckCircle } from "react-icons/fi";

const ProductDetails = () => {
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState("");
  const [productInfo, setProductInfo] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    if (location.state && location.state.item) {
      setProductInfo(location.state.item);
      setActiveImage(location.state.item.img);
    }
    setPrevLocation(location.pathname);
  }, [location]);

  if (!productInfo) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <p className="text-lg font-medium text-neutral-500">Loading product details...</p>
      </div>
    );
  }

  // Generate placeholder thumbnails using the main product image
  const thumbnails = [
    productInfo.img,
    productInfo.img,
    productInfo.img,
  ];

  return (
    <div className="w-full mx-auto bg-neutral-50/30 pb-20">
      <div className="max-w-container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="py-6">
          <Breadcrumbs title={productInfo.productName} prevLocation={prevLocation} />
        </div>

        {/* Main Product Section: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl p-6 md:p-10 border border-neutral-100 shadow-sm">
          
          {/* Left Column: Gallery (5 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Main Hero Image */}
            <div className="relative bg-neutral-50 rounded-2xl border border-neutral-100 h-[320px] sm:h-[450px] md:h-[500px] flex items-center justify-center overflow-hidden p-6 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-full max-w-full object-contain rounded-xl hover:scale-105 transition-transform duration-500"
                  src={activeImage}
                  alt={productInfo.productName}
                />
              </AnimatePresence>
            </div>

            {/* Thumbnail selector */}
            <div className="flex items-center gap-3">
              {thumbnails.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(thumb)}
                  className={`w-20 h-20 bg-neutral-50 border rounded-xl p-2 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                    activeImage === thumb
                      ? "border-neutral-900 ring-2 ring-neutral-900/5 shadow-sm"
                      : "border-neutral-100 hover:border-neutral-300"
                  }`}
                >
                  <img src={thumb} alt="thumb" className="max-h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Info & Trust (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <ProductInfo productInfo={productInfo} />

            {/* Trust Building Grid */}
            <div className="grid grid-cols-2 gap-4 border-t border-neutral-100 pt-8 mt-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-100">
                  <FiTruck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-neutral-800">Free Shipping</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">On orders over $99</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-100">
                  <FiRotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-neutral-800">Easy Returns</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">30-day return policy</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-100">
                  <FiShield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-neutral-800">Secure Payments</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">100% SSL encryption</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-100">
                  <FiCheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-neutral-800">Quality Guarantee</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Genuine certified products</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab section */}
        <div className="mt-12 bg-white rounded-3xl p-6 md:p-10 border border-neutral-100 shadow-sm">
          {/* Tab Header Links */}
          <div className="flex items-center gap-6 border-b border-neutral-100 pb-4">
            {["description", "specifications", "shipping"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm md:text-base font-semibold capitalize pb-4 relative transition-colors duration-200 ${
                  activeTab === tab ? "text-neutral-900" : "text-neutral-400 hover:text-neutral-700"
                }`}
              >
                <span>{tab}</span>
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-950 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content panel */}
          <div className="pt-6">
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-neutral-500 leading-relaxed text-sm md:text-base"
                >
                  <p className="mb-4">
                    {productInfo.des || "This product features sophisticated styling and premium quality, curated from top-tier materials to provide an exceptional user experience."}
                  </p>
                  <p>
                    Built with durability in mind and optimized for modern everyday requirements. It represents the perfect harmony of ergonomic utility and sleek, high-end aesthetics.
                  </p>
                </motion.div>
              )}

              {activeTab === "specifications" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-base"
                >
                  <div className="flex items-center justify-between py-2.5 border-b border-neutral-100">
                    <span className="text-neutral-400">Color Variant</span>
                    <span className="font-semibold text-neutral-800">{productInfo.color}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-neutral-100">
                    <span className="text-neutral-400">Available Status</span>
                    <span className="font-semibold text-green-600">In Stock</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-neutral-100">
                    <span className="text-neutral-400">SKU Code</span>
                    <span className="font-semibold text-neutral-800">ORB-{productInfo._id || "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-neutral-100">
                    <span className="text-neutral-400">Collection Group</span>
                    <span className="font-semibold text-neutral-800">Summer & Spring Collection</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "shipping" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-neutral-500 leading-relaxed text-sm md:text-base"
                >
                  <p className="mb-3">
                    We offer express delivery globally. Standard shipping takes between 3 to 5 business days, while priority overnight shipping options are available at checkout.
                  </p>
                  <p>
                    All items are packed securely in eco-friendly sustainable packaging to ensure that your products arrive in pristine condition.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products Carousel (You May Also Like) */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {SplOfferData.slice(0, 4).map((item) => (
              <Product
                key={item._id}
                _id={item._id}
                img={item.img}
                productName={item.productName}
                price={item.price}
                color={item.color}
                badge={item.badge}
                des={item.des}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
