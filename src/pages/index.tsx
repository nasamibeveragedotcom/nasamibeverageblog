// pages/index.tsx

import Head from 'next/head';

export default function NasamiPage() {
  return (
    <>
      <Head>
        <title>Nasami Beverage</title>
        <meta name="description" content="Nature’s Best in Every Sip" />
      </Head>

      <main className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-xl p-8">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Welcome to Nasami Beverage</h2>
          <p className="text-gray-700 text-lg mb-6">
            At Nasami Beverage, we are passionate about bringing you the finest natural drinks that energize your body and refresh your mind. From coconut water to plant-based beverages, our mission is to celebrate the purest offerings from nature while helping you make informed choices for a healthier lifestyle.
          </p>

          <ul className="space-y-2 text-gray-800 text-base mb-8">
            <li>
              <strong>Website:</strong>{' '}
              <a
                href="https://nasamibeverage.com/"
                className="text-blue-600 underline hover:text-blue-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://nasamibeverage.com/
              </a>
            </li>
            <li><strong>Email:</strong> info@nasamibeverage.com</li>
            <li><strong>Phone:</strong> +84357-595-739</li>
            <li><strong>Address:</strong> 21 Quang Trung Street, Hoi Thuong Ward, Pleiku City, Gia Lai Province.</li>
          </ul>

          <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7743.374001677817!2d108.00540200000002!3d13.977227!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316c1f9318160f3f%3A0x1d36df8732e35428!2sNasami%20Beverage!5e0!3m2!1svi!2sus!4v1754118100601!5m2!1svi!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </main>
    </>
  );
}
