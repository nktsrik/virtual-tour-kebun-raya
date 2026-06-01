'use client';

export default function HubungiKamiSection() {
  return (
    <div id="tentang" className="w-full py-16" style={{ backgroundColor: "#A5410F" }}>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* GOOGLE MAPS */}
        <div className="w-full h-80 rounded-xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1978.2877903179513!2d115.088691!3d-8.2839775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23dea19df0ab5%3A0x4fa3437ea1e247e2!2sKebun%20Raya%20Eka%20Karya%20Bali!5e0!3m2!1sid!2sid!4v1733550000000!5m2!1sid!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* INFORMASI KONTAK */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-green-700 mb-4">Informasi Kontak</h2>

          <div className="space-y-3 text-gray-700">
            <p><strong>Alamat:</strong> Kebun Raya Eka Karya Bali, Bedugul, Tabanan</p>
            <p><strong>Telepon:</strong> (0368) 2033211</p>
            <p><strong>Email:</strong> info@kebunrayabedugul.id</p>
            <p><strong>Jam Operasional:</strong> 08.00 – 18.00 WITA</p>
          </div>

          <a
            href="https://maps.app.goo.gl/KHfs636JvNUSc4oT7"
            target="_blank"
            className="mt-6 block w-full text-center bg-green-700 hover:bg-green-800 text-white py-2 rounded-xl font-semibold"
          >
            Buka di Google Maps
          </a>
        </div>

      </div>
    </div>
  );
}
