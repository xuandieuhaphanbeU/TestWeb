import logo from "@/assets/logo.png";

const SiteFooter = () => (
  <footer className="bg-earth text-earth-foreground">
    <div className="container py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Logo" className="h-10 w-10" />
            <span className="font-display font-bold text-xl">Phù Sa Vị Giác</span>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            Hương sắc Vĩnh Long — Di sản Lục tỉnh Nam Kỳ. Tái hiện hành trình ẩm thực
            đặc trưng từ thuở khai hoang đến hiện đại.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-4">Nhóm Thực Hiện</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Hoàng Huy</li>
            <li>Tiến Long</li>
            <li>Thiện Phú</li>
            <li>Nhật Huy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-lg mb-4">Nguồn Tư Liệu</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Sử liệu tỉnh Vĩnh Long</li>
            <li>Sách ẩm thực Nam Bộ</li>
            <li>
              <a
                href="https://vinhlong.gov.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-100 transition-opacity"
              >
                Website Du lịch Vĩnh Long
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-earth-foreground/20 mt-8 pt-6 text-center text-sm opacity-60">
        © 2026 Nhóm Phù Sa Vị Giác — Tin học 12
      </div>
    </div>
  </footer>
);

export default SiteFooter;
