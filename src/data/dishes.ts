export interface Dish {
  id: string;
  name: string;
  season: "dry" | "flood";
  station: 1 | 2 | 3;
  description: string;
  origin: string;
  ingredients: string[];
}

export const dishes: Dish[] = [
  // Station 1 - Khai Hoang
  {
    id: "ca-loc-nuong-trui",
    name: "Cá lóc nướng trui",
    season: "dry",
    station: 1,
    description: "Cá lóc tươi nguyên con được vùi vào rơm khô rồi đốt lửa. Cách nấu nguyên thủy nhất của người khai hoang — không cần nồi niêu, chỉ cần lửa rơm và đất.",
    origin: "Từ thuở khai hoang vùng đất mới, người dân bắt cá dưới đồng rồi nướng ngay tại ruộng.",
    ingredients: ["Cá lóc đồng", "Rơm khô", "Rau sống đồng quê"],
  },
  {
    id: "chuot-dong-quay-lu",
    name: "Chuột đồng quay lu",
    season: "dry",
    station: 1,
    description: "Chuột đồng làm sạch, ướp sả ớt, quay trong lu đất nung bằng than hoa. Lớp da giòn rụm, thịt ngọt đậm — sản vật đặc trưng mùa gặt.",
    origin: "Mùa gặt lúa, chuột đồng béo mập, trở thành nguồn đạm quan trọng của nông dân.",
    ingredients: ["Chuột đồng", "Sả", "Ớt", "Ngũ vị hương", "Lu đất nung"],
  },
  {
    id: "mam-kho",
    name: "Mắm kho",
    season: "flood",
    station: 1,
    description: "Mắm cá linh hoặc mắm cá sặc kho sệt với cà tím, ăn kèm rau đồng mùa nước nổi. Hương vị mặn mà, đậm đà, là linh hồn của bữa cơm miền Tây.",
    origin: "Mùa nước nổi, cá tôm đầy đồng, người dân làm mắm để dự trữ quanh năm.",
    ingredients: ["Mắm cá linh", "Cà tím", "Ớt", "Đường thốt nốt"],
  },
  {
    id: "rau-tap-tang",
    name: "Rau tập tàng",
    season: "flood",
    station: 1,
    description: "Tổng hợp các loại rau dại mọc quanh nhà: rau dền, rau sam, đọt lang, mồng tơi... Nấu canh đơn giản nhưng bổ dưỡng, thể hiện triết lý sống hòa mình cùng thiên nhiên.",
    origin: "Người khai hoang hái rau quanh vườn, trộn chung lại nấu thành canh — 'tập tàng' nghĩa là gom góp.",
    ingredients: ["Rau dền", "Rau sam", "Đọt lang", "Mồng tơi", "Tôm đồng"],
  },
  {
    id: "bong-sung",
    name: "Bông súng mắm kho",
    season: "flood",
    station: 1,
    description: "Bông súng tươi chấm mắm kho — sự kết hợp hoàn hảo giữa vị giòn mát của hoa đồng và vị mặn đậm của mắm. Biểu tượng ẩm thực mùa nước nổi.",
    origin: "Bông súng mọc tự nhiên trên đồng nước, trở thành rau ăn kèm phổ biến nhất.",
    ingredients: ["Bông súng", "Mắm kho", "Ớt hiểm"],
  },

  // Station 2 - Giao Thoa
  {
    id: "banh-xeo",
    name: "Bánh xèo",
    season: "dry",
    station: 2,
    description: "Bánh xèo Vĩnh Long vỏ mỏng giòn rụm, nhân tôm thịt giá đỗ. Khác bánh xèo miền Trung ở kích thước lớn và vỏ mỏng hơn, cuốn rau sống chấm nước mắm chua ngọt.",
    origin: "Du nhập từ ẩm thực dân gian, phát triển mạnh trong các dịp lễ hội, đám tiệc vùng Lục tỉnh.",
    ingredients: ["Bột gạo", "Nước cốt dừa", "Nghệ", "Tôm", "Thịt ba chỉ", "Giá đỗ"],
  },
  {
    id: "banh-bo",
    name: "Bánh bò",
    season: "dry",
    station: 2,
    description: "Bánh bò nướng thơm mùi lá dứa và nước cốt dừa, ruột rỗ tổ ong đặc trưng. Là món quà quen thuộc trong các dịp cúng đình, lễ hội.",
    origin: "Ảnh hưởng từ kỹ thuật làm bánh của người Hoa, biến tấu với nguyên liệu địa phương.",
    ingredients: ["Bột gạo", "Đường", "Nước cốt dừa", "Lá dứa"],
  },
  {
    id: "bun-nuoc-leo",
    name: "Bún nước lèo",
    season: "flood",
    station: 2,
    description: "Bún nước lèo Vĩnh Long — nước dùng nấu từ mắm bò hóc, sả, ngải bún tạo màu vàng đặc trưng. Ăn kèm rau sống, bắp chuối, giá. Dấu ấn văn hóa Khơ-me đậm nét.",
    origin: "Món ăn mang đậm ảnh hưởng Khơ-me, phổ biến nhất vào mùa nước nổi khi nguyên liệu dồi dào.",
    ingredients: ["Bún", "Mắm bò hóc", "Sả", "Ngải bún", "Cá lóc", "Tôm"],
  },
  {
    id: "lau-mam",
    name: "Lẩu mắm",
    season: "flood",
    station: 2,
    description: "Nồi lẩu mắm nghi ngút khói — mắm cá linh làm nền, nhúng đủ loại rau đồng, cá, tôm, mực. Bữa tiệc cộng đồng thể hiện tinh thần hào sảng Nam Bộ.",
    origin: "Sự giao thoa văn hóa Việt-Hoa-Khơ-me, phát triển thành món ăn đặc trưng vùng sông nước.",
    ingredients: ["Mắm cá linh", "Cá basa", "Tôm", "Mực", "Rau muống", "Bông súng", "Bắp chuối"],
  },

  // Station 3 - Hiện Đại
  {
    id: "cam-sanh",
    name: "Cam sành Vĩnh Long",
    season: "dry",
    station: 3,
    description: "Cam sành trồng trên đất phù sa — vỏ sần sùi xấu xí nhưng nước ngọt thanh, thơm nồng. Được nâng cấp thành nước ép thương hiệu, mứt cam, tinh dầu cam.",
    origin: "Vùng chuyên canh cam sành lớn nhất ĐBSCL, đang phát triển thương hiệu quốc gia.",
    ingredients: ["Cam sành", "Đường", "Đá"],
  },
  {
    id: "buoi-nam-roi",
    name: "Bưởi Năm Roi",
    season: "dry",
    station: 3,
    description: "Bưởi Năm Roi Bình Minh — tôn nữ hoàng trái cây Vĩnh Long. Múi dày, ngọt thanh, không hạt. Được chế biến thành gỏi bưởi, chè bưởi, nước ép cao cấp.",
    origin: "Đặc sản nổi tiếng xã Mỹ Hòa, huyện Bình Minh — thương hiệu OCOP quốc gia.",
    ingredients: ["Bưởi Năm Roi", "Tôm khô", "Thịt heo", "Rau răm", "Đậu phộng"],
  },
  {
    id: "ca-tai-tuong-chien-xu",
    name: "Cá tai tượng chiên xù",
    season: "flood",
    station: 3,
    description: "Cá tai tượng nguyên con chiên giòn xù, dựng đứng trên đĩa như tác phẩm nghệ thuật. Cuốn bánh tráng, rau sống — đặc sản du lịch cù lao nổi tiếng.",
    origin: "Món ăn truyền thống được nâng cấp food styling, trở thành biểu tượng du lịch ẩm thực cù lao.",
    ingredients: ["Cá tai tượng", "Bột chiên xù", "Bánh tráng", "Rau sống", "Nước mắm pha"],
  },
  {
    id: "dac-san-cu-lao",
    name: "Đặc sản cù lao",
    season: "flood",
    station: 3,
    description: "Bữa tiệc tại vườn trái cây cù lao — gồm cá lóc nướng, gỏi cuốn, chè trái cây, kẹo dừa. Trải nghiệm du lịch ẩm thực trọn gói giữa sông nước.",
    origin: "Phát triển mô hình du lịch sinh thái, biến ẩm thực truyền thống thành sản phẩm du lịch.",
    ingredients: ["Cá lóc", "Tôm càng xanh", "Trái cây mùa", "Kẹo dừa", "Mật ong"],
  },
];
