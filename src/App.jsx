import './App.css';
import React, { useState, useEffect, useRef } from "react";

import { gsap } from 'gsap';
import SplitType from 'split-type';
import {ScrollTrigger } from 'gsap/ScrollTrigger';

import logo from './assets/logo.jpg';
import hero from './assets/hero.jpeg';
import staff1 from './assets/staff1.jpeg';
import staff2 from './assets/staff2.jpeg';
import staff3 from './assets/staff3.jpeg';
import pak1 from './assets/nikkahpak.jpeg';
import pak2 from './assets/bridalpak.jpeg';
import pak3 from './assets/walimapak.jpeg';
import pak4 from './assets/partypak.jpeg';
import cus1 from './assets/cus1.jpeg';
import cus2 from './assets/cus2.jpeg';
import cus3 from './assets/cus3.jpeg';
import cus4 from './assets/cus4.jpeg';
import cus5 from './assets/cus5.jpeg';
import cus6 from './assets/cus6.jpeg';
import cus7 from './assets/cus7.jpeg';
import cus8 from './assets/cus8.jpeg';
import cus9 from './assets/cus9.jpeg';
import cus10 from './assets/cus10.jpeg';
import cus11 from './assets/cus11.jpeg';
import cus12 from './assets/cus12.jpeg';
import cus13 from './assets/cus13.jpeg';
import cus14 from './assets/cus14.jpeg';
import cus15 from './assets/cus15.jpeg';
import cus16 from './assets/cus16.jpeg';
import cus17 from './assets/cus17.jpeg';
import cus18 from './assets/cus18.jpeg';
import cus19 from './assets/cus19.jpeg';
import cus20 from './assets/cus20.jpeg';
import cus21 from './assets/cus21.jpeg';
import eye from './assets/eye.jpeg'
import back from './assets/back.jpeg'

import Swal from "sweetalert2";

 



 function Project() {

  

  const [isOpen, setIsOpen] = useState(false);

  // menu toggle state


  const [showContact, setShowContact] = useState(false);

// add to cart state

const packages = [
  { id: 1, title: "Bridal Glam", desc: "Perfect bridal makeup for your big day.", price: 120, img: cus1 },
  { id: 2, title: "Party Look", desc: "Glam party makeup for evening events.", price: 80, img: cus2 },
  { id: 3, title: "Natural Glow", desc: "Soft makeup for daily look.", price: 55, img: cus3 },
  { id: 4, title: "Hair Styling", desc: "Elegant hair styling for any occasion.", price: 70, img: cus4 },
  { id: 5, title: "Skin Glow", desc: "Brightening facial for flawless skin.", price: 90, img: cus6 },
  { id: 6, title: "Party Hair", desc: "Trendy hair styling for events.", price: 75, img: cus11 },
  { id: 7, title: "Bridal Package", desc: "Full bridal makeup + hair styling.", price: 150, img: cus19 },
  { id: 8, title: "Makeup Touch-Up", desc: "Quick touch-up for last minute events.", price: 40, img: cus8 },
];








// 1. Add to Cart Function (Updated with Qty)
const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Add to cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: `${product.title} added successfully`,
        confirmButtonColor: "#f43f5e",
      });

      return [...prevItems, { ...product, qty: 1 }];
    });

    setShowCart(true);
  };

  // Quantity update
  const updateQty = (id, amount) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item
        )
    );
  };

  // Remove item
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Get qty for button
  const getQty = (id) => {
    const item = cartItems.find((i) => i.id === id);
    return item ? item.qty : 0;
  };

  // Total price
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Download bill
  const downloadBill = () => {
    let bill = "---- BEAUTY STUDIO BILL ----\n\n";
    cartItems.forEach((item) => {
      bill += `${item.title} (x${item.qty}) - $${item.price * item.qty}\n`;
    });
    bill += `\nTotal Amount: $${totalPrice}`;

    const element = document.createElement("a");
    const file = new Blob([bill], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "bill.txt";
    document.body.appendChild(element);
    element.click();

    setCartItems([]);
    setShowCart(false);

    Swal.fire("Success", "Bill downloaded and cart cleared!", "success");
  };
  /* ===================== SERVICES DATA ===================== */
  const allServices = [
    { id: 1, title: "Mahndi", desc: "Beautiful mehndi design for all occasions.", price: "Rs 1500", img: cus9 },
    { id: 2, title: "Hairstyles", desc: "Latest hairstyle trends for parties and events.", price: "Rs 1200", img: cus2 },
    { id: 3, title: "Party Makeup", desc: "Party makeup with bold eyes and glowing skin.", price: "Rs 2500", img: cus3 },
    { id: 4, title: "Bridal Makeup", desc: "Full bridal makeup with lashes and contour.", price: "Rs 8000", img: cus4 },
    { id: 5, title: "Deal Makeup", desc: "Special makeup package for deals and offers.", price: "Rs 5000", img: cus5 },
    { id: 6, title: "Facial", desc: "Glowing facial for healthy skin.", price: "Rs 2000", img: cus6 },
    { id: 7, title: "Hair Extensions", desc: "Hair extensions for long and thick hair.", price: "Rs 3500", img: cus10 },
    { id: 8, title: "Eye Lash Extensions", desc: "Eyelash extensions for fuller lashes.", price: "Rs 1800", img: cus11 },
    { id: 9, title: "Manicure", desc: "Beautiful manicure for stylish nails.", price: "Rs 900", img: cus9 },
    { id: 10, title: "Pedicure", desc: "Pedicure for clean and healthy feet.", price: "Rs 1000", img: cus14 },
    { id: 11, title: "Wax", desc: "Waxing services for smooth skin.", price: "Rs 700", img: cus21 },
  ];

  /* ===================== STATES ===================== */
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  /* ===================== INPUT CHANGE (SUGGESTIONS) ===================== */
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.trim() === "") {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const historyMatches = searchHistory.filter((item) =>
      item.toLowerCase().includes(value.toLowerCase())
    );

    const serviceMatches = allServices
      .filter(
        (item) =>
          item.title.toLowerCase().includes(value.toLowerCase()) ||
          item.desc.toLowerCase().includes(value.toLowerCase())
      )
      .map((item) => item.title);

    const combined = [...new Set([...historyMatches, ...serviceMatches])];

    setSuggestions(combined);
    setShowSuggestions(true);
  };

  /* ===================== SEARCH BUTTON ===================== */
  const handleSearch = () => {
    const query = search.trim();

    if (query === "") {
      Swal.fire({
        icon: "warning",
        title: "Oops 😅",
        text: "Please search something first",
        confirmButtonColor: "#ec4899",
      });
      return;
    }

    setSearchHistory((prev) =>
      prev.includes(query) ? prev : [...prev, query]
    );

    const filtered = allServices.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.desc.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Not Available 💔",
        text: "This service will be available soon",
        confirmButtonColor: "#ec4899",
      });
      setSearch("");
      return;
    }

    setResults(filtered);
    setShowResults(true);
    setShowSuggestions(false);
    setSearch("");
  };

  /* ===================== JSX ===================== */
 
      
  
// booking data


 
// hero section animation

  const headingRef = useRef(null);
  const heroRef = useRef(null);
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = [hero, cus4, cus19, cus8, cus10,cus13,cus16];

  useEffect(() => {
    // Text animation
    const split = new SplitType(headingRef.current, { types: "chars" });
    gsap.from(split.chars, {
      y: 60,
      opacity: 0,
      duration: 0.7,
      ease: "power4.out",
      stagger: 0.05,
    });

    // Hero image animation loop
    const interval = setInterval(() => {
      // Animate fade out
      gsap.to(heroRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          // Change image after fade out
          setCurrentImage(prev => (prev + 1) % heroImages.length);

          // Fade in new image
          gsap.to(heroRef.current, { opacity: 1, duration: 0.5 });
        },
      });
    }, 3000); // Change every 3 seconds

    return () => {
      split.revert();
      clearInterval(interval);
    };
  }, []);
  const [bookedServices, setBookedServices] = useState([]);
const [showBooking, setShowBooking] = useState(false);

const handleBookNowFromSearch = (item) => {
  setShowResults(false); // search popup close

  Swal.fire({
    icon: "success",
    title: "Booking Successful 🎉",
    text: `You booked: ${item.title}`,
    confirmButtonColor: "#f43f5e",
  }).then(() => {
    // ✅ yahin booking save ho rahi hai
    setBookedServices((prev) => {
      const alreadyBooked = prev.find((s) => s.id === item.id);
      if (alreadyBooked) return prev; // duplicate avoid
      return [...prev, item];
    });
  });
};// circle image animations
  useEffect(() => {
  const cards = document.querySelectorAll('.team-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
}, []);


gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: "Manicure", desc: "Luxury Nail Care", img: cus10 },
  { title: "Pedicure", desc: "Foot Treatment", img: cus15 },
  { title: "Hair & Makeup", desc: "Bridal Look", img: cus16 },
  { title: "Lip Blushing", desc: "Natural Tint", img: cus17 },
  { title: "Permanent Brows", desc: "Microblading", img: cus19 },
  { title: "Facial", desc: "Skin Glow", img: cus20 },
];

  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((item) => {
      const image = item.querySelector(".image-circle");
      const text = item.querySelector(".text-circle");

      gsap.set(text, { opacity: 0, scale: 0.8 });

      gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 75%",
         
        
        },
      })
        .to(image, {
          x: 200,
          y: -40,
          duration: 2,
          ease: "power3.out",
        })
        .to(
          text,
          {
            opacity: 1,
            scale: 1,
            duration: 2,
            ease: "power3.out",
          },
          "-=0.5"
        );
    });
  }, []);


  return (
    <>
      {/* NAVBAR */}

  


  
      <nav>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 relative">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <img src={logo} className="h-10 w-auto logo" />
            <span className="text-2xl font-bold brand-text">
              Beauty Studio
            </span>
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li><a href="#" className="nav-btn">Home</a></li>
            <li><a href="#services" className="nav-btn">Services</a></li>

            <li>
              <button className="nav-btn" onClick={() => setShowContact(true)}>
                Contact
              </button>
            </li>

            <li>
              <button className="nav-btn" onClick={() => setShowBooking(true)}>
                Booking
              </button>
            </li>

            <li>
              <button className="nav-btn" onClick={() => setShowCart(true)}>
                🛒 Cart ({cartItems.length})
              </button>
            </li>
          </ul>

          {/* DESKTOP SEARCH */}
          <div className="hidden md:block">
            <div className="searchWrapper">
              <input
                type="text"
                value={search}
                onChange={handleInputChange}
                placeholder="Search services..."
                className="searchInput"
              />
              <button className="searchBtn" onClick={handleSearch}>
                Search
              </button>

              {showSuggestions && suggestions.length > 0 && (
                <div className="suggestionsBox">
                  {suggestions.map((item, i) => (
                    <div
                      key={i}
                      className="suggestionItem"
                      onClick={() => {
                        setSearch(item);
                        setShowSuggestions(false);
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* MOBILE MENU */}
          {isOpen && (
            <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden z-50 p-4 space-y-4">

              {/* MOBILE SEARCH */}
              {/* MOBILE SEARCH */}
<div className="searchWrapper">
  <input
    type="text"
    value={search}
    onChange={handleInputChange}
    placeholder="Search services..."
    className="searchInput"
  />
  <button
    className="searchBtn"
    onClick={() => {
      handleSearch();
      setIsOpen(false);
    }}
  >
    Search
  </button>

  {/* ✅ MOBILE SUGGESTIONS */}
  {showSuggestions && suggestions.length > 0 && (
    <div className="suggestionsBox">
      {suggestions.map((item, i) => (
        <div
          key={i}
          className="suggestionItem"
          onClick={() => {
            setSearch(item);
            setShowSuggestions(false);
          }}
        >
          {item}
        </div>
      ))}
    </div>
  )}
</div>

              <a href="#" className="block nav-btn" onClick={() => setIsOpen(false)}>
                Home
              </a>

              <a href="#services" className="block nav-btn" onClick={() => setIsOpen(false)}>
                Services
              </a>

              <button
                className="block w-full text-left nav-btn"
                onClick={() => {
                  setShowContact(true);
                  setIsOpen(false);
                }}
              >
                Contact
              </button>

              <button
                className="block w-full text-left nav-btn"
                onClick={() => {
                  setShowBooking(true);
                  setIsOpen(false);
                }}
              >
                Booking
              </button>

              <button
                className="block w-full text-left nav-btn"
                onClick={() => {
                  setShowCart(true);
                  setIsOpen(false);
                }}
              >
                🛒 Cart ({cartItems.length})
              </button>

            </div>
          )}

        </div>
      </nav>
  
  {showResults && (
  <div className="searchOverlay">
    <div className="searchPopup">
      <button className="closeBtn" onClick={() => setShowResults(false)}>✕</button>

      <div className="resultsGrid">
        {results.map((item) => (
          <div className="serviceCard" key={item.id}>
            <img src={item.img} alt={item.title} />
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
            <span>{item.price}</span>

            <button
              className="bookBtn"
              onClick={() => handleBookNowFromSearch(item)}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
)}
   

{showBooking && (
  <div className="bookingOverlay">
    <div className="bookingBox">
      <button className="closeBtn" onClick={() => setShowBooking(false)}>
        ✕
      </button>

      <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
        Your Bookings 💖
      </h2>

      {bookedServices.length > 0 ? (
        <div className="servicesGrid">
          {bookedServices.map((s) => (
            <div className="serviceCard" key={s.id}>
              <img src={s.img} className="serviceImg" />
              <div className="serviceText">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <p className="price">{s.price}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>
          No services booked yet 😔
        </p>
      )}
    </div>
  </div>
)}
{/* contact */}
<div className="pageWrapper">
  {/* navbar + page content */}

  {showContact && (
    <div className="contactPopWrapper">

      <div className="contactPopBox">

        {/* CLOSE */}
        <button
          className="closeBtn"
          onClick={() => setShowContact(false)}
        >
          ✕
        </button>

        {/* ===== SAME FORM (NO CHANGE) ===== */}
        <section className="contact-section">
          <div className="contact-wrapper">

            {/* LEFT */}
            <div className="shape-gallery">
              <div className="shape-card shape-circle">
                <img src={cus11} />
                <span>Bridal Makeup</span>
              </div>

              <div className="shape-card shape-diamond">
                <img src={cus2} />
                <span>Hair Styling</span>
              </div>

              <div className="shape-card shape-hexagon">
                <img src={cus3} />
                <span>Nail Extensions</span>
              </div>

              <div className="shape-card shape-rounded">
                <img src={cus4} />
                <span>Facial</span>
              </div>
            </div>

            {/* RIGHT */}
            <div className="contact-box">
              <h2>Book Your Beauty Session ✨</h2>
              <p>Luxury care for hair, skin & nails</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();

                  Swal.fire({
                    icon: "success",
                    title: "Submitted 💖",
                    text: "Your booking request has been sent!",
                    confirmButtonColor: "#f43f5e",
                  });

                  setShowContact(false);
                }}
              >
                <input type="text" placeholder="Your Name" required />
                <input type="tel" placeholder="Phone Number" required />

                <select required>
                  <option>Select Service</option>
                  <option>Facial</option>
                  <option>Hair Styling</option>
                  <option>Nail Extensions</option>
                  <option>Waxing</option>
                  <option>Bridal Makeup</option>
                </select>

                <textarea placeholder="Message (optional)"></textarea>

                <button type="submit">Book Appointment</button>
              </form>
            </div>

          </div>
        </section>
        {/* ===== END ===== */}

      </div>
    </div>
  )}
</div>
{/* card pop */}
{showCart && (
        <div className="cart-overlay">
          <div className="cart-modal">
            <button className="close-btn" onClick={() => setShowCart(false)}>
              X
            </button>

            <h2>Your Cart</h2>

            {cartItems.length === 0 ? (
              <p>No booking yet.</p>
            ) : (
              <div>
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <h4>{item.title}</h4>
                      <p>${item.price} × {item.qty}</p>
                    </div>

                    <div className="qty-btns">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, +1)}>+</button>
                    </div>

                    <button onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                ))}

                <div className="total">
                  Total: ${totalPrice}
                </div>

                <button className="download-btn" onClick={downloadBill}>
                  Download Bill
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    {/* HERO SECTION */}
{/* HERO SECTION */}
<section className="hero-section w-screen min-h-screen pt-24 overflow-hidden">
  <div className="w-screen min-h-screen flex items-center">

    {/* LEFT CONTENT */}
    <div className="lg:w-1/2 w-full flex flex-col justify-center px-10 py-16">
      <h2 className="text-sm title-font text-gray-500 tracking-widest">
        BEAUTY STUDIO
      </h2>

      <h1 className="hero-text text-gray-900 text-4xl font-medium mb-4">
        Glamour & Elegance for Every Occasion
      </h1>

      <div className="flex mb-4">
        <a className="grow text-indigo-500 border-b-2 border-indigo-500 py-2 text-lg px-1">
          Services
        </a>
        <a className="grow border-b-2 border-gray-300 py-2 text-lg px-1">
          Packages
        </a>
        <a className="grow border-b-2 border-gray-300 py-2 text-lg px-1">
          Testimonials
        </a>
      </div>

      <p className="leading-relaxed mb-6">
        From bridal makeup to party glam, our professional team ensures you shine
        on every occasion.
      </p>

      <div className="flex">
        <span className="title-font font-medium text-2xl text-gray-900">
          $58.00
        </span>
        <button className="ml-auto text-white bg-indigo-500 py-2 px-6 rounded">
          Book Now
        </button>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="lg:w-1/2 w-full h-screen">
      <img
        ref={heroRef}
        src={heroImages[currentImage]}
        alt="Beauty Studio"
        className="w-full h-full object-cover"
      />
    </div>

  </div>
</section>

<section class="package-section text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col text-center w-full mb-20">
      <h1 class="text-2xl font-medium title-font mb-4 text-gray-900">Beauty Packages</h1>
      <p class="lg:w-2/3 mx-auto leading-relaxed text-base">
        Discover our specially curated beauty packages for bridal, party glam, and daily glow. Choose your perfect look and let our experts make you shine.
      </p>
    </div>
    <div class="flex flex-wrap -m-4">
      <div class="p-4 lg:w-1/4 md:w-1/2">
        <div class="h-full flex flex-col items-center text-center package-card">
          <img alt="package" class="shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src={pak1}/>
          <div class="w-full">
            <h2 class="title-font font-medium text-lg text-gray-900">Bridal Glam</h2>
            <h3 class="text-gray-500 mb-3">Complete Bridal Package</h3>
            <p class="mb-4">Full makeup, hair styling, and final touch-ups for your special day.</p>
            <span class="inline-flex">
              <a class="text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>

     
      <div class="p-4 lg:w-1/4 md:w-1/2">
        <div class="h-full flex flex-col items-center text-center package-card">
          <img alt="package" class="shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src={cus16}/>
          <div class="w-full">
            <h2 class="title-font font-medium text-lg text-gray-900">Party Glam</h2>
            <h3 class="text-gray-500 mb-3">Party Makeup + Hair</h3>
            <p class="mb-4">Bold eyes, glowing skin, and stylish hair for your night out.</p>
            <span class="inline-flex">
              <a class="text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>

     
      <div class="p-4 lg:w-1/4 md:w-1/2">
        <div class="h-full flex flex-col items-center text-center package-card">
          <img alt="package" class="shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src={pak3}/>
          <div class="w-full">
            <h2 class="title-font font-medium text-lg text-gray-900">Glow Up</h2>
            <h3 class="text-gray-500 mb-3">Skin Glow Treatment</h3>
            <p class="mb-4">Brightening facial + light makeup for a natural radiant glow.</p>
            <span class="inline-flex">
              <a class="text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>

    
      <div class="p-4 lg:w-1/4 md:w-1/2">
        <div class="h-full flex flex-col items-center text-center package-card">
          <img alt="package" class="shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src={pak4}/>
          <div class="w-full">
            <h2 class="title-font font-medium text-lg text-gray-900">Bridal Touch-Up</h2>
            <h3 class="text-gray-500 mb-3">Touch-Up + Re-touch</h3>
            <p class="mb-4">Quick touch-up for bridal events and photo shoots.</p>
            <span class="inline-flex">
              <a class="text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a class="ml-2 text-gray-500">
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>




{/* cards */}


<div id='#book' className="max-w-6xl mx-auto px-4 py-10">

  {/* ===== TOP SECTION (Heading + Paragraph) ===== */}
  <div className="text-center mb-10">
    <h1 className="text-3xl font-bold text-gray-900 mb-3">
      Beauty Studio Packages
    </h1>
    <p className="text-gray-500 text-sm">
      Choose your perfect package and add to cart. Fast delivery & premium service.
    </p>
  </div>

  {/* ===== CARDS ===== */}
  <div className="cards-row">
        {packages.map((pkg) => (
          <div className="card" key={pkg.id}>
            <a href="#"><img className="card-img" src={pkg.img} alt={pkg.title} /></a>
            <div className="card-body">
              <div className="card-top">
                <span className="badge">Top Rated</span>
                <div className="stars">★★★★★</div>
              </div>
              <a href="#"><h5 className="card-title">{pkg.title}</h5></a>
              <p className="card-desc">{pkg.desc}</p>
              <div className="card-bottom">
                <span className="price">${pkg.price}</span>

                {/* Button Count */}
                <button className="card-btn" onClick={() => addToCart(pkg)}>
                  {getQty(pkg.id) === 0 ? "Add to cart" : getQty(pkg.id)}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
</div>
   

{/* card 2 section */}


 <section id='#services' className="beauty-section">
  <div className="beauty-container">
    <div className="beauty-heading">
      <h2>Our Beauty Services</h2>
      <p>Discover our premium beauty treatments designed to enhance your glow and confidence.</p>
    </div>

    <div className="beauty-grid">
      {/* Card 1 */}
      <a href="#" className="beauty-card">
        <img className="beauty-img" src={eye} alt="Beauty Service" />
        <div className="beauty-content">
          <h5>Eye Scrub & Lash Lift</h5>
          <p>Revitalize your eyes with gentle scrubbing and lifting for brighter and fuller lashes.</p>
          <button className="beauty-btn">
            Read more
            <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                 viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"/>
            </svg>
          </button>
        </div>
      </a>

      {/* Card 2 */}
      <a href="#" className="beauty-card">
        <img className="beauty-img" src={cus8} alt="Beauty Service" />
        <div className="beauty-content">
          <h5>Nail Extension & Art</h5>
          <p>Get stylish and long-lasting nails with our premium extensions and custom nail art.</p>
          <button className="beauty-btn">
            Read more
            <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                 viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"/>
            </svg>
          </button>
        </div>
      </a>

      {/* Card 3 */}
      <a href="#" className="beauty-card">
        <img className="beauty-img" src={cus15} alt="Beauty Service" />
        <div className="beauty-content">
          <h5>Hair Extension Styling</h5>
          <p>Transform your look with natural hair extensions and professional styling services.</p>
          <button className="beauty-btn">
            Read more
            <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                 viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"/>
            </svg>
          </button>
        </div>
      </a>

      {/* Card 4 */}
      <a href="#" className="beauty-card">
        <img className="beauty-img" src={cus10} alt="Beauty Service" />
        <div className="beauty-content">
          <h5>Facial & Skin Glow</h5>
          <p>Enjoy a refreshing facial treatment to brighten your skin and reduce blemishes.</p>
          <button className="beauty-btn">
            Read more
            <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                 viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"/>
            </svg>
          </button>
        </div>
      </a>
    </div>
  </div>
</section>

{/* team */}

    <section className="services-section">
   
  <div className="services-content">
    <h2>Our Premium Beauty Services</h2>
    <p>
      Enhancing your natural beauty with expert care, luxury treatments,
      and flawless results — tailored just for you.
    </p>
  </div>

  <div className="services-grid">
    {/* yahan tumhara 6 circles wala code */}
  </div>
      <div className="services-grid">
        {services.map((item, index) => (
          <div
            className="service-item"
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
          >
            {/* TEXT CIRCLE */}
            <div className="text-circle">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

            {/* IMAGE CIRCLE */}
            <div className="image-circle">
              <img src={item.img} alt={item.title} />
            </div>
          </div>
        ))}
      </div>
    </section>

{/* section */}

<section className="beauty-team-section">
  <div className="container px-5 py-24 mx-auto">
    <div className="text-center mb-16">
      <h2 className="section-title">Our Beauty Experts</h2>
      <p className="section-subtitle">
        Meet our professional artists who bring elegance, care and perfection to every service.
      </p>
    </div>

    <div className="flex flex-wrap -m-4">
      {/* Card 1 */}
      <div className="lg:w-1/3 mb-6 p-4">
        <div className="beauty-card">
          <img className="beauty-avatar" src={staff1} alt="Beauty Expert" />
          <p className="beauty-text">
            Specialized in bridal makeup and luxury skincare treatments with 8+ years of experience.
          </p>
          <h3 className="beauty-name">Ayesha Khan</h3>
          <p className="beauty-role">Senior Makeup Artist</p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="lg:w-1/3 mb-6 p-4">
        <div className="beauty-card">
          <img className="beauty-avatar" src={staff2} alt="Beauty Expert" />
          <p className="beauty-text">
            Expert in modern hairstyles, hair treatments and creative styling for all occasions.
          </p>
          <h3 className="beauty-name">Sara Malik</h3>
          <p className="beauty-role">Hair Stylist</p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="lg:w-1/3 mb-6 p-4">
        <div className="beauty-card">
          <img className="beauty-avatar" src={staff3} alt="Beauty Expert" />
          <p className="beauty-text">
            Certified skincare specialist delivering glowing facials and advanced skin therapies.
          </p>
          <h3 className="beauty-name">Noor Fatima</h3>
          <p className="beauty-role">Skin Specialist</p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* contact */}

<section id="contact-section" className="contact-section hide-contact">
  <div className="contact-wrapper">

    {/* LEFT – IMAGE GALLERY */}
   <div className="shape-gallery">
  <div className="shape-card shape-circle">
    <img src={cus11} />
    <span>Bridal Makeup</span>
  </div>

  <div className="shape-card shape-diamond">
    <img src={cus2} />
    <span>Hair Styling</span>
  </div>

  <div className="shape-card shape-hexagon">
    <img src={cus3} />
    <span>Nail Extensions</span>
  </div>

  <div className="shape-card shape-rounded">
    <img src={cus4} />
    <span>Facial</span>
  </div>

  <div className="shape-card shape-circle">
    <img src={cus5} />
    <span>Waxing</span>
  </div>

  <div className="shape-card shape-diamond">
    <img src={cus6} />
    <span>Threading</span>
  </div>

  <div className="shape-card shape-hexagon">
    <img src={cus7} />
    <span>Massage</span>
  </div>

  <div className="shape-card shape-rounded">
    <img src={cus8} />
    <span>Hair Color</span>
  </div>
</div>

    {/* RIGHT – BEAUTY FORM */}
    <div className="contact-box">
      <h2>Book Your Beauty Session ✨</h2>
      <p>Luxury care for hair, skin & nails</p>

      <form>
        <input type="text" placeholder="Your Name" />
        <input type="tel" placeholder="Phone Number" />

        <select>
          <option>Select Service</option>
          <option>Facial</option>
          <option>Hair Styling</option>
          <option>Nail Extensions</option>
          <option>Waxing</option>
          <option>Bridal Makeup</option>
        </select>

        <textarea placeholder="Message (optional)"></textarea>

        <button type="submit">Book Appointment</button>
      </form>
    </div>

  </div>
</section>
{/* End of Team Section */}

 <footer className="beauty-footer">
  <div className="footer-container">

    {/* Brand */}
    <div className="footer-brand">
      <img src={logo} alt="Beauty Studio" />
      <h2>Beauty Studio</h2>
      <p>
        Premium salon services crafted to enhance your natural beauty.
        Feel confident. Feel radiant.
      </p>
    </div>

    {/* Links */}
    <div className="footer-links">
      <h3>Explore</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Packages</a></li>
        <li><a href="#">Book Appointment</a></li>
      </ul>
    </div>

    {/* Services */}
    <div className="footer-links">
      <h3>Our Services</h3>
      <ul>
        <li><a href="#">Facials</a></li>
        <li><a href="#">Hair Styling</a></li>
        <li><a href="#">Nail Extensions</a></li>
        <li><a href="#">Waxing</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div className="footer-contact">
      <h3>Contact</h3>
      <p>📍 Karachi, Pakistan</p>
      <p>📞 +92 325 766346</p>
      <p>✉️ beauty@studio.com</p>

      <div className="footer-socials">
        <a href="#">🌸</a>
        <a href="#">📸</a>
        <a href="#">💄</a>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Beauty Studio. All rights reserved.</p>
  </div>
</footer>

</> 
  );
}

export default Project;

