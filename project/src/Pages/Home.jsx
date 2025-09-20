import React, { useEffect, useState } from 'react';
import Navbar from '../Component/Navbar';
import Intro from '../Component/Intro';
import axios from 'axios';
import Footer from '../Component/Footer';

// اصلاح‌شده: دریافت و نگهداری داده‌ها از res.data، کنترل loading و error، استفاده از فیلدهای درست عکس و عنوان
export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/photos?_limit=6')
      .then((res) => {
        // axios پاسخ را در res.data قرار می‌دهد
        setItems(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError('خطا در دریافت داده‌ها');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <Navbar />
      <Intro />
      

      <div className="container mt-4">
        {loading && <p>در حال بارگذاری...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row">
          {items.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6 col-sm-12 mb-4">
              <div className="card h-100">
                {/* JSONPlaceholder provides thumbnailUrl و url و title */}
                <img
                  src={item.thumbnailUrl || item.url}
                  className="card-img-top"
                  alt={item.title}
                />
                <div className="card-body">
                  <p className="card-text">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Footer/>
      </div>
    </main>
  );
}
