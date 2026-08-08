import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

        {/* Logo + Thông tin */}
        <div className="lg:col-span-2 text-center lg:text-left">
          <Link
            href="/"
            className="flex items-center justify-center lg:justify-start gap-3 mb-6"
          >
            <Image
              src="/pics/K_logo.png"
              alt="K1 Shop"
              width={45}
              height={45}
            />

            <h2 className="text-3xl font-bold text-white">
              K1 Fashion
            </h2>
          </Link>

          <div className="space-y-3 text-base">
            <p>01 Võ Văn Ngân</p>
            <p>Thủ Đức, TP. Hồ Chí Minh</p>
            <p>Việt Nam</p>
            <p>Hotline: 0123 456 789</p>
          </div>
        </div>

        {/* Shop */}
        <div className="text-center lg:text-left">
          <h3 className="text-xl font-semibold text-white mb-5">
            Shop
          </h3>

          <ul className="space-y-3">
            <li><Link href="/">Nam</Link></li>
            <li><Link href="/">Nữ</Link></li>
            <li><Link href="/">Trẻ em</Link></li>
            <li><Link href="/">Phụ kiện</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="text-center lg:text-left">
          <h3 className="text-xl font-semibold text-white mb-5">
            Company
          </h3>

          <ul className="space-y-3">
            <li><Link href="/">Giới thiệu</Link></li>
            <li><Link href="/">Liên hệ</Link></li>
            <li><Link href="/">Tuyển dụng</Link></li>
            <li><Link href="/">Điều khoản</Link></li>
          </ul>
        </div>

        {/* Hỗ trợ */}
        <div className="text-center lg:text-left">
          <h3 className="text-xl font-semibold text-white mb-5">
            Hỗ trợ
          </h3>

          <ul className="space-y-3">
            <li><Link href="/">FAQ</Link></li>
            <li><Link href="/">Đổi trả</Link></li>
            <li><Link href="/">Chính sách bảo mật</Link></li>
            <li><Link href="/">Vận chuyển</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700 py-6 text-center text-gray-400">
        © 2026 K1 Shop. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
