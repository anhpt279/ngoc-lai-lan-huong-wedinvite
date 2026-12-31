import heroPhoto from "../assett/Ngọc Lai - Lan Hương/071A6619_(2).jpg";
import brideCollagePhoto from "../assett/Ngọc Lai - Lan Hương/071A6527_(2).jpg";
import coupleCollagePhoto from "../assett/Ngọc Lai - Lan Hương/071A6702_(2).jpg";
import traditionalBannerPhoto from "../assett/Ngọc Lai - Lan Hương/071A7670_(2).jpg";
import groomPortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A7222_(2).jpg";
import bridePortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A6543_(2).jpg";
import thankYouPhoto from "../assett/Ngọc Lai - Lan Hương/071A7765_(2).jpg";
import albumWhitePortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A6550_(2).jpg";
import albumCouplePhoto from "../assett/Ngọc Lai - Lan Hương/071A6598_(2).jpg";
import albumTouchPhoto from "../assett/Ngọc Lai - Lan Hương/071A6657_(2).jpg";
import albumSeatedPhoto from "../assett/Ngọc Lai - Lan Hương/071A6666_(2).jpg";
import albumCloseupPhoto from "../assett/Ngọc Lai - Lan Hương/071A6752_(2).jpg";
import albumTraditionalPortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A7248_(2).jpg";
import albumFormalPortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A7265_(2).jpg";
import albumFormalCouplePhoto from "../assett/Ngọc Lai - Lan Hương/071A7274_(2).jpg";
import albumPlayfulPhoto from "../assett/Ngọc Lai - Lan Hương/071A7296_(2).jpg";
import albumCloseCouplePhoto from "../assett/Ngọc Lai - Lan Hương/071A7327_(2).jpg";
import albumPortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A7353_(2).jpg";
import albumRedPortraitPhoto from "../assett/Ngọc Lai - Lan Hương/071A7670_(3).jpg";
import albumRedBouquetPhoto from "../assett/Ngọc Lai - Lan Hương/071A7688_(2).jpg";
import groomQrCode from "../assett/qr_chu_re.png";
import brideQrCode from "../assett/qr_co_dau.png";

export type WeddingSide = "nha-trai" | "nha-gai";

// Giữ chuỗi rỗng cho những thông tin chưa được gia đình cung cấp.
export const wedding = {
  groom: {
    name: "Ngọc Lai",
    shortName: "Ngọc Lai",
    birthOrder: "Quý Nam",
    father: "",
    mother: "Phạm Thị Lân",
  },
  bride: {
    name: "Lan Hương",
    shortName: "Lan Hương",
    birthOrder: "Thứ Nữ",
    father: "Phạm Hữu Toàn",
    mother: "Nguyễn Thị Viên",
  },
  ceremony: {
    date: "2027-01-17",
    lunarDate: "10 / 12",
    lunarYear: "Bính Ngọ",
    time: "10:00",
  },
  sides: {
    "nha-trai": {
      label: "Nhà trai",
      ceremonyName: "Lễ thành hôn",
      location: "Tư gia nhà trai",
      mapsUrl: "https://maps.app.goo.gl/ZQsZhsXiHcsnzvLv6",
      homeAddress: "Số 235, Đường Măng Non, Tượng Lĩnh, Thanh Hóa",
      address: "Số 235, Măng Non, Thôn Văn Sơn, Xã Tượng Lĩnh, Tỉnh Thanh Hóa",
      province: "Thanh Hóa",
      banquet: {
        date: "2027-01-17",
        lunarDate: "10 / 12",
        lunarYear: "Bính Ngọ",
        time: "11:00",
      },
    },
    "nha-gai": {
      label: "Nhà gái",
      ceremonyName: "Lễ vu quy",
      location: "Tư gia nhà gái",
      mapsUrl:
        "https://www.google.com/maps/place/19%C2%B035'28.9%22N+105%C2%B043'48.1%22E/@19.591372,105.7274621,17z/data=!3m1!4b1!4m4!3m3!8m2!3d19.591372!4d105.730037?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
      homeAddress: "Số 118, Đường 525B, Tượng Lĩnh, Thanh Hóa",
      address: "Số 118, Đường 525B, Tượng Lĩnh, Thanh Hóa",
      province: "Thanh Hóa",
      banquet: {
        date: "2027-01-17",
        lunarDate: "10 / 12",
        lunarYear: "Bính Ngọ",
        time: "11:00",
      },
    },
  },
  photos: {
    hero: heroPhoto,
    collage: [brideCollagePhoto, coupleCollagePhoto],
    banner: traditionalBannerPhoto,
    groom: groomPortraitPhoto,
    bride: bridePortraitPhoto,
    album: [
      albumWhitePortraitPhoto,
      albumCouplePhoto,
      albumTouchPhoto,
      albumSeatedPhoto,
      albumCloseupPhoto,
      albumTraditionalPortraitPhoto,
      albumFormalPortraitPhoto,
      albumPlayfulPhoto,
      albumCloseCouplePhoto,
      albumPortraitPhoto,
      albumRedPortraitPhoto,
      albumRedBouquetPhoto,
    ],
    thankYou: thankYouPhoto,
  },
  giftQrCodes: {
    groom: groomQrCode,
    bride: brideQrCode,
  },
  story:
    "Chúng mình sẽ cùng nhau bước tiếp một hành trình mới, nơi chúng mình nắm tay nhau, vun đắp yêu thương và xây dựng một mái ấm riêng. Trong ngày trọng đại này, chúng mình mong được đón nhận sự hiện diện, những nụ cười và lời chúc phúc yêu thương từ gia đình, bạn bè – những người đã luôn đồng hành và dành tình cảm cho chúng mình.",
};

export function getWeddingParties(side: WeddingSide) {
  const groom = {
    person: wedding.groom,
    family: wedding.sides["nha-trai"],
  };
  const bride = {
    person: wedding.bride,
    family: wedding.sides["nha-gai"],
  };
  return side === "nha-gai" ? [bride, groom] : [groom, bride];
}

export function isWeddingSide(value: unknown): value is WeddingSide {
  return value === "nha-trai" || value === "nha-gai";
}

export function displayDate(date: string) {
  if (!date) return "";
  return date.split("-").reverse().join(" / ");
}
