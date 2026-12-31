import {
  wedding,
  displayDate,
  getWeddingParties,
  type WeddingSide,
} from "@/lib/wedding";
import { Icon } from "./icon";
import { Photo } from "./photo";
import { Countdown } from "./countdown";
import { WishBook } from "./wish-book";
import { InvitationCover } from "./invitation-cover";
import { MusicToggle } from "./music-toggle";
import { GiftBox } from "./gift-box";

function BlankValue({ value, label }: { value: string; label: string }) {
  return (
    <span
      className={value ? "" : "blank-value"}
      aria-label={value ? undefined : `${label} để trống`}
    >
      {value || "\u00a0"}
    </span>
  );
}

function formatWeekday(date: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(`${date}T12:00:00+07:00`));
}

export function WeddingPage({ side }: { side: WeddingSide }) {
  const family = wedding.sides[side];
  const schedule = family.banquet;
  const parties = getWeddingParties(side);
  const [first, second] = getWeddingParties("nha-trai");
  const coupleNames = `${first.person.shortName} & ${second.person.shortName}`;
  const ceremonyName = family.ceremonyName;
  const address = family.address;
  const coupleTitle = (
    <>
      <span className="couple-name">{first.person.shortName}</span>
      <span className="name-heart" aria-hidden="true">
        <Icon name="heart" />
      </span>
      <span className="sr-only">và</span>
      <span className="couple-name">{second.person.shortName}</span>
    </>
  );
  const dateLabel = displayDate(schedule.date).replaceAll(" / ", ".");
  const ceremonyTime = wedding.ceremony.time;
  const ceremonyFamily = wedding.sides[side];
  const ceremonySideName = ceremonyFamily.label.toLowerCase();
  const ceremonyMapsUrl = ceremonyFamily.mapsUrl;
  const banquetMapsUrl = family.mapsUrl;
  const eventTime = schedule.time;
  const [lunarDay, lunarMonth] = schedule.lunarDate.split(" / ");
  const lunarDate = `${Number(lunarDay)} / ${Number(lunarMonth)} năm ${schedule.lunarYear}`;
  const weekday = formatWeekday(schedule.date);

  return (
    <div className="wedding-sheet">
      <div className="ambient-background" aria-hidden="true">
        {Array.from({ length: 3 }, (_, index) => (
          <span className="ambient-butterfly" key={index}>
            <svg viewBox="0 0 40 40" focusable="false">
              <g className="butterfly-wing butterfly-wing-left">
                <path d="M20 20C13 5 4 7 5 14c1 7 7 11 15 12Z" />
                <path d="M20 24C11 20 6 27 9 33c3 5 9 3 12-6Z" />
              </g>
              <g className="butterfly-wing butterfly-wing-right">
                <path d="M20 20C27 5 36 7 35 14c-1 7-7 11-15 12Z" />
                <path d="M20 24C29 20 34 27 31 33c-3 5-9 3-12-6Z" />
              </g>
              <path
                className="butterfly-body"
                d="M20 18c-2 4-1 10 0 13m0-13c-1-4-4-5-5-5m5 5c1-4 4-5 5-5"
              />
            </svg>
          </span>
        ))}
      </div>
      <InvitationCover
        names={coupleTitle}
        date={dateLabel}
        initials={["N", "L"]}
      />
      <main id="main">
        <section className="cover-photo" aria-labelledby="couple-names">
          <Photo
            src={wedding.photos.hero}
            alt="Ảnh cưới của đôi mình"
            className="cover-image"
            priority
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="cover-caption">
            <h1 id="couple-names" className="handwriting" tabIndex={-1}>
              {coupleTitle}
            </h1>
            <p>Trân trọng báo tin</p>
            <time dateTime={schedule.date}>{dateLabel}</time>
          </div>
        </section>
        <section
          className="countdown-section"
          aria-label="Đếm ngược đến ngày vui"
        >
          <p>Chúng mình cùng đếm ngược đến ngày vui</p>
          <Countdown date={schedule.date} time={schedule.time} />
        </section>
        <section className="scrapbook" aria-label="Ảnh kỷ niệm của đôi mình">
          <div className="scrapbook-photo scrapbook-photo-one">
            <Photo
              src={wedding.photos.collage[0]}
              reveal
              alt="Ảnh cô dâu"
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <div className="scrapbook-photo scrapbook-photo-two">
            <Photo
              src={wedding.photos.collage[1]}
              reveal
              alt="Ảnh cưới của đôi mình"
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <p className="scrapbook-note">
            Bên nhau, hôm nay và mãi mãi
            <span>{dateLabel}</span>
          </p>
        </section>
        <section className="married-banner" aria-label="Hạnh phúc lứa đôi">
          <Photo
            src={wedding.photos.banner}
            alt="Ảnh cưới của đôi mình"
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="married-caption">
            <span className="handwriting">Trăm năm</span>
            <span>hạnh phúc</span>
          </div>
        </section>
        <section
          className="invitation"
          id="loi-moi"
          aria-labelledby="invitation-title"
        >
          <h2 id="invitation-title">
            Trân trọng kính mời
            <span className="invitation-guest">Quý Khách</span>
            đến dự buổi tiệc chung vui cùng gia đình chúng tôi
          </h2>
          <div className="families">
            {parties.map(({ person, family }) => (
              <article key={family.label}>
                <h3>{family.label}</h3>
                <p>
                  {person.father && (
                    <>
                      Ông {person.father}
                      <br />
                    </>
                  )}
                  {person.mother && <>Bà {person.mother}</>}
                </p>
                <address>{family.homeAddress}</address>
              </article>
            ))}
          </div>
          <p className="couple-announcement">
            Trân trọng báo tin {ceremonyName.toLowerCase()} của con chúng tôi
          </p>
          <div className="invitation-names handwriting">
            <span>
              {first.person.name}
              <small className="person-title">{first.person.birthOrder}</small>
            </span>
            <span className="names-heart" aria-hidden="true">
              <Icon name="heart" size={25} />
            </span>
            <span>
              {second.person.name}
              <small className="person-title">{second.person.birthOrder}</small>
            </span>
          </div>
          <article className="event-card" aria-labelledby="ceremony-title">
            <h3 id="ceremony-title">{ceremonyName}</h3>
            <p className="event-time">
              Hôn lễ được cử hành tại tư gia {ceremonySideName} vào lúc{" "}
              <BlankValue value={ceremonyTime} label="Giờ cử hành hôn lễ" />
            </p>
            <address>{ceremonyFamily.homeAddress}</address>

            <time className="event-date" dateTime={schedule.date}>
              {dateLabel}
            </time>
            <p className="event-weekday">{weekday}</p>
            <p className="event-lunar">
              Nhằm ngày {Number(lunarDay)} tháng {Number(lunarMonth)} năm{" "}
              {schedule.lunarYear}
            </p>
            <section
              className="banquet-details"
              aria-labelledby="banquet-title"
            >
              <h4 id="banquet-title">Tiệc chung vui</h4>
              <div className="banquet-date">
                <span>
                  Vào hồi{" "}
                  <BlankValue value={eventTime} label="Giờ tiệc chung vui" />
                </span>
                <span>
                  Ngày{" "}
                  <BlankValue value={dateLabel} label="Ngày tiệc chung vui" />
                </span>
                <span>
                  Âm lịch{" "}
                  <BlankValue value={lunarDate} label="Ngày âm lịch mời cơm" />
                </span>
              </div>
            </section>
            <div className="event-location">
              <h4>Tại {family.location.toLowerCase()}</h4>
              <address>{address}</address>
              {banquetMapsUrl ? (
                <a
                  className="map-link"
                  href={banquetMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Xem chỉ đường
                  <Icon name="arrow" size={15} />
                </a>
              ) : (
                <p className="map-pending">Liên kết bản đồ sẽ được cập nhật.</p>
              )}
            </div>
          </article>
        </section>
        <section
          className="couple-portraits"
          id="chung-minh"
          aria-label="Chú rể và cô dâu"
        >
          <article className="portrait-row">
            <Photo
              src={wedding.photos.groom}
              reveal
              alt="Ảnh cưới của chú rể và cô dâu"
              className="portrait-photo portrait-groom"
              sizes="(max-width: 500px) 45vw, 225px"
            />
            <div className="portrait-caption">
              <h2 className="handwriting">Chú rể</h2>
              <p>{wedding.groom.shortName}</p>
            </div>
          </article>
          <article className="portrait-row portrait-row-bride">
            <div className="portrait-caption">
              <h2 className="handwriting">Cô dâu</h2>
              <p>{wedding.bride.shortName}</p>
            </div>
            <Photo
              src={wedding.photos.bride}
              reveal
              alt="Ảnh cô dâu"
              className="portrait-photo portrait-bride"
              sizes="(max-width: 500px) 45vw, 225px"
            />
          </article>
        </section>
        <section className="our-story" aria-labelledby="story-title">
          <h2 className="handwriting" id="story-title">
            Câu chuyện của chúng mình
          </h2>
          <p>{wedding.story}</p>
          <span className="story-heart" aria-hidden="true">
            ♡
          </span>
        </section>
        <section
          className="album-section"
          id="album"
          aria-labelledby="album-title"
        >
          <h2 className="handwriting" id="album-title">
            Album ảnh cưới
          </h2>
          <div className="album-grid">
            {wedding.photos.album.map((photo, index) => (
              <Photo
                src={photo}
                reveal
                alt={`Ảnh cưới ${index + 1}`}
                className={`album-photo${photo.width > photo.height ? " album-photo-landscape" : ""}`}
                sizes={
                  photo.width > photo.height
                    ? "(max-width: 500px) 100vw, 500px"
                    : "(max-width: 500px) 47vw, 235px"
                }
                key={photo.src}
              />
            ))}
          </div>
        </section>
        <WishBook side={side} />
        <GiftBox />
        <section className="thank-you" aria-labelledby="thanks-title">
          <Photo
            src={wedding.photos.thankYou}
            alt="Ảnh cưới của đôi mình"
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="thank-you-caption">
            <h2 id="thanks-title" className="handwriting">
              Kính Mời
            </h2>
            <p>
              Sự hiện diện của quý vị là niềm vinh hạnh cho gia đình chúng tôi.
              Rất hân hạnh được đón tiếp.
            </p>
          </div>
        </section>
      </main>
      <MusicToggle />
    </div>
  );
}
