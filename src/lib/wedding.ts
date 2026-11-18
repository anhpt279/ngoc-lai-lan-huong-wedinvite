import heroPhoto from "../../public/images/wedding/dsc00013.jpg";
import bridePhoto from "../../public/images/wedding/dsc00111.jpg";
import veilPhoto from "../../public/images/wedding/dsc00163.jpg";
import ringsPhoto from "../../public/images/wedding/dsc00251.jpg";
import groomPhoto from "../../public/images/wedding/dsc00279.jpg";
import mirrorPhoto from "../../public/images/wedding/dsc00387.jpg";
import seatedPhoto from "../../public/images/wedding/dsc00497.jpg";
import standingPhoto from "../../public/images/wedding/dsc00510.jpg";
import traditionalLandscapePhoto from "../../public/images/wedding/dsc00563.jpg";
import traditionalPortraitPhoto from "../../public/images/wedding/dsc00610.jpg";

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
      mapsUrl: "https://maps.app.goo.gl/GXbWSMiNhsWW7KXJ8",
      address:
        "Số nhà 237, đường Măng Non, Thôn Quỳnh Tiến, Xã Tượng Lĩnh, Tỉnh Thanh Hóa",
      province: "Thanh Hóa",
      banquet: {
        date: "2026-12-12",
        lunarDate: "04 / 11 / 2026",
        time: "14:00",
      },
    },
    "nha-gai": {
      label: "Nhà gái",
      ceremonyName: "Lễ vu quy",
      location: "Tư gia nhà gái",
      mapsUrl:
        "https://www.google.com/maps/place/NGUYEN+DUY+THAI+(%C4%90%C3%ACnh+Cao)/@20.7030238,106.1915128,17z/data=!3m1!4b1!4m6!3m5!1s0x31359574365dcf4f:0x508b965bac0af8d!8m2!3d20.7030238!4d106.1915128!16s%2Fg%2F11rcq4cfc9?entry=ttu&g_ep=EgoyMDI2MTExNS4wIKXMDSoASAFQAw%3D%3D",
      address: "Xóm 3, Thôn Đình Cao, Xã Tiên Tiến, Tỉnh Hưng Yên",
      province: "Hưng Yên",
      banquet: {
        date: "2026-12-12",
        lunarDate: "04 / 11 / 2026",
        time: "09:00",
      },
    },
  },
  photos: {
    hero: heroPhoto.src,
    collage: [bridePhoto.src, groomPhoto.src],
    banner: traditionalLandscapePhoto.src,
    groom: groomPhoto.src,
    bride: bridePhoto.src,
    album: [
      veilPhoto,
      ringsPhoto,
      mirrorPhoto,
      seatedPhoto,
      standingPhoto,
      traditionalPortraitPhoto,
      traditionalLandscapePhoto,
    ],
    thankYou: traditionalLandscapePhoto.src,
  },
  story:
    "Chúng mình sẽ cùng nhau viết tiếp một hành trình mới – nơi chúng mình sẽ cùng nắm tay nhau, vun đắp yêu thương và xây dựng một mái ấm của riêng mình. Trong ngày trọng đại này, chúng mình mong được đón nhận sự hiện diện, những nụ cười và lời chúc phúc yêu thương từ gia đình, bạn bè – những người đã luôn đồng hành và dành tình cảm cho chúng mình.",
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
