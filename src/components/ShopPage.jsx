import React, { useState } from "react";

const ShopPage = () => {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const flowers = [
    { id: 1, name: "Qizil atirgul", price: 15000, img: "https://www.ciceknet.com/upload-data/product/images/609144-uploadedfiles-sc_4570j-1484057889.jpg" },
    { id: 2, name: "Oq atirgul", price: 12000, img: "https://i.pinimg.com/736x/67/e4/f8/67e4f8a69c0bf65a1160bc1688808be1.jpg" },
    { id: 3, name: "Lola", price: 10000, img: "https://wallpapers.com/images/hd/red-roses-laptop-u5gys87kpl9kfcwd.jpg" },
    { id: 4, name: "Gvozdika", price: 9000, img: "https://img.freepik.com/premium-photo/red-carnations-flowers-isolated-on-white-background_1028938-516897.jpg" },
    { id: 5, name: "Orxideya", price: 25000, img: "https://sun9-13.userapi.com/A07HBygRuWmb_Rl3YOz0luIPUp9ok1R7cNMPxw/It6hL1ZfppE.jpg" },
    { id: 6, name: "Lavanda", price: 18000, img: "https://cdn.nur.kz/images/1120/4b2af90774a2d083.jpeg" },
    { id: 7, name: "Romashka", price: 8000, img: "https://wallpapers.com/images/hd/daisy-flowers-4k-i8flm39hpn3lwl1b.jpg" },
    { id: 8, name: "Nilufar", price: 20000, img: "http://homepagedesigner.telekom.de/imageprocessor/processor.cls/CMTOI/cm4all/com/widgets/PhotoToi/12/98/11/48/144970a4563/scale_1200_0%3Bdonotenlarge/144970a4563" },
    { id: 9, name: "Pion", price: 17000, img: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/173/365/479/452/414/26/600006831254b1.jpeg" },
    { id: 10, name: "Atirgul mix", price: 22000, img: "https://yt3.googleusercontent.com/xMWshicY6PtZG60ahaM03P66FESx3udN5ekdKE-D9OoUlf82I2hS80dVho7TxD24ddBjIoQZaXU=s900-c-k-c0x00ffffff-no-rj" },
    { id: 11, name: "Tulipanova", price: 19000, img: "https://i.pinimg.com/736x/71/7a/65/717a65f92ae43b205ad75e9866548425.jpg" },
    { id: 12, name: "Kaktus", price: 11000, img: "https://i.ytimg.com/vi/ioVjrA2PI4Y/maxresdefault.jpg" },
  ];

  const filteredFlowers = flowers.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (flower) => {
    const existing = cart.find((item) => item.id === flower.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === flower.id ? { ...item, count: item.count + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...flower, count: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <div className="min-h-screen bg-[#0e1a10] text-gray-800">
      <header className="p-6 bg-white shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-[#0e1a10]">🌸 FlowerShop</h1>
        <input
          type="text"
          placeholder="Gul nomini kiriting..."
          className="border rounded-xl px-4 py-2 w-full md:w-80 focus:ring-2 focus:ring-pink-400 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex items-center space-x-4">
          <p className="font-semibold">🛒 Savat: {cart.length} ta</p>
          <button
            onClick={() => setCart([])}
            className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-6 py-2 rounded-[10px] transition"
          >
            Tozalash
          </button>
        </div>
      </header>

      {/* shop page flowers */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-white">
        {filteredFlowers.length > 0 ? (
          filteredFlowers.map((flower) => (
            <div
              key={flower.id}
              className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition"
            >
              <img src={flower.img} alt={flower.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{flower.name}</h2>
                <p className="text-pink-400 font-bold mb-3">
                  {flower.price.toLocaleString()} so‘m
                </p>
                <button
                  onClick={() => addToCart(flower)}
                  className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-6 py-2 rounded-[10px] transition"
                >
                  Savatga qo‘shish
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            ❌ Hech narsa topilmadi...
          </p>
        )}
      </main>

      {cart.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg text-white shadow-inner p-6 mt-10 rounded-t-3xl">
          <h2 className="text-2xl font-bold mb-4 text-white">🛍 Sizning savatingiz</h2>
          <ul className="space-y-3">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between items-center border-b pb-3">
                <div className="flex items-center gap-3">
                  <img src={item.img} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-white">
                      {item.count} × {item.price.toLocaleString()} so‘m
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold text-white">
                    {(item.price * item.count).toLocaleString()} so‘m
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 cursor-pointer"
                  >
                    ❌
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-right mt-4 text-lg font-semibold">
            💰 Jami: {total.toLocaleString()} so‘m
          </p>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
