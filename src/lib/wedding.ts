export type WeddingSide = "nha-trai" | "nha-gai";

// Giữ chuỗi rỗng cho những thông tin chưa được gia đình cung cấp.
export const wedding = {
  groom: {
    name: "Phạm Tiến Anh",
    shortName: "Tiến Anh",
    father: "Phạm Tiến Tao",
    mother: "Lê Thị Thịnh",
  },
  bride: {
    name: "Nguyễn Thanh Hoa",
    shortName: "Thanh Hoa",
    father: "Nguyễn Tuấn Anh",
    mother: "Doãn Thị Hạnh",
  },
  ceremony: {
    date: "2026-12-12",
    lunarDate: "04 / 11 / 2026",
    time: "",
    side: "nha-trai" as WeddingSide,
  },
  sides: {
    "nha-trai": {
      label: "Nhà trai",
      ceremonyName: "Lễ thành hôn",
      location: "Tư gia nhà trai",
      address:
        "Số nhà 237, đường Măng Non, Thôn Quỳnh Tiến, Xã Tượng Lĩnh, Tỉnh Thanh Hóa",
      province: "Thanh Hóa",
      banquet: { date: "", lunarDate: "", time: "" },
    },
    "nha-gai": {
      label: "Nhà gái",
      ceremonyName: "Lễ vu quy",
      location: "Tư gia nhà gái",
      address: "Xóm 3, Thôn Đình Cao, Xã Tiên Tiến, Tỉnh Hưng Yên",
      province: "Hưng Yên",
      banquet: { date: "", lunarDate: "", time: "" },
    },
  },
  // Đặt ảnh trong public/images rồi điền đường dẫn, ví dụ /images/hero/cover.jpg.
  photos: {
    hero: "",
    collage: ["", ""],
    banner: "",
    groom: "",
    bride: "",
    album: ["", "", "", "", "", ""],
    thankYou: "",
  },
  story:
    "Chúng mình cùng bước vào một hành trình mới, cùng sẻ chia và xây dựng tổ ấm. Trong ngày đặc biệt này, chúng mình mong được đón nhận sự hiện diện và những lời chúc yêu thương của gia đình, bạn bè.",
};

export function isWeddingSide(value: unknown): value is WeddingSide {
  return value === "nha-trai" || value === "nha-gai";
}

export function displayDate(date: string) {
  if (!date) return "";
  return date.split("-").reverse().join(" / ");
}

export function mapsLink(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
