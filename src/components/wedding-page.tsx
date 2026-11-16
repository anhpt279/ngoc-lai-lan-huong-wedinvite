import Link from "next/link";
import {
  wedding,
  mapsLink,
  displayDate,
  type WeddingSide,
} from "@/lib/wedding";
import { Icon } from "./icon";
import { Photo } from "./photo";
import { Countdown } from "./countdown";
import { WishBook } from "./wish-book";
import { InvitationCover } from "./invitation-cover";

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

export function WeddingPage({ side }: { side: WeddingSide }) {
  const family = wedding.sides[side];
  const ceremonyFamily = wedding.sides[wedding.ceremony.side];
  const coupleNames = `${wedding.groom.shortName} & ${wedding.bride.shortName}`;
  const coupleTitle = (
    <>
      {wedding.groom.shortName}
      <span className="name-heart" aria-hidden="true">
        <Icon name="heart" />
      </span>
      <span className="sr-only"> và </span>
      {wedding.bride.shortName}
    </>
  );
  const dateLabel = displayDate(wedding.ceremony.date).replaceAll(" / ", ".");

  return (
    <div className="wedding-sheet">
      <div className="ambient-background" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span className="ambient-petal" key={index} />
        ))}
      </div>
      <InvitationCover names={coupleTitle} date={dateLabel} />
      <main id="main">
        <section className="cover-photo" aria-labelledby="couple-names">
          <Photo
            src={wedding.photos.hero}
            alt={`Ảnh cưới ${coupleNames}`}
            className="cover-image"
            priority
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="cover-caption">
            <h1 id="couple-names" className="handwriting" tabIndex={-1}>
              {coupleTitle}
            </h1>
            <p>Save the date</p>
            <time dateTime={wedding.ceremony.date}>{dateLabel}</time>
          </div>
        </section>
        <nav className="side-switch" aria-label="Chọn thiệp mời">
          <Link
            href="/nha-trai"
            aria-current={side === "nha-trai" ? "page" : undefined}
          >
            Nhà trai
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            href="/nha-gai"
            aria-current={side === "nha-gai" ? "page" : undefined}
          >
            Nhà gái
          </Link>
        </nav>
        <section
          className="countdown-section"
          aria-label="Đếm ngược đến lễ thành hôn"
        >
          <p>
            We will become
            <br />
            husband and wife in
          </p>
          <Countdown
            date={wedding.ceremony.date}
            time={wedding.ceremony.time}
          />
        </section>
        <section className="scrapbook" aria-label="Ảnh kỷ niệm của đôi mình">
          <div className="paper-outline" aria-hidden="true" />
          <div className="scrapbook-photo scrapbook-photo-one">
            <Photo
              src={wedding.photos.collage[0]}
              reveal
              alt="Ảnh kỷ niệm của đôi mình thứ nhất"
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <div className="scrapbook-photo scrapbook-photo-two">
            <Photo
              src={wedding.photos.collage[1]}
              reveal
              alt="Ảnh kỷ niệm của đôi mình thứ hai"
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <span className="paper-tape tape-one" aria-hidden="true" />
          <span className="paper-tape tape-two" aria-hidden="true" />
          <span className="scrapbook-heart" aria-hidden="true">
            ♡
          </span>
        </section>
        <section className="married-banner" aria-label="Just married">
          <Photo
            src={wedding.photos.banner}
            alt="Ảnh cưới của đôi mình"
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="married-caption">
            <span className="handwriting">Just</span>
            <span>married</span>
          </div>
        </section>
        <section
          className="invitation"
          id="loi-moi"
          aria-labelledby="invitation-title"
        >
          <h2 id="invitation-title">
            Trân trọng kính mời quý khách đến
            <br />
            chung vui cùng gia đình chúng tôi
          </h2>
          <div className="families">
            <article>
              <h3>Nhà trai</h3>
              <p>
                Ông {wedding.groom.father}
                <br />
                Bà {wedding.groom.mother}
              </p>
              <address>{wedding.sides["nha-trai"].address}</address>
            </article>
            <article>
              <h3>Nhà gái</h3>
              <p>
                Ông {wedding.bride.father}
                <br />
                Bà {wedding.bride.mother}
              </p>
              <address>{wedding.sides["nha-gai"].address}</address>
            </article>
          </div>
          <div className="invitation-names handwriting">
            <span>{wedding.groom.name}</span>
            <span className="names-heart" aria-hidden="true">
              <Icon name="heart" size={25} />
            </span>
            <span className="sr-only">và</span>
            <span>{wedding.bride.name}</span>
          </div>
          <article className="event-card" aria-labelledby="ceremony-title">
            <h3 id="ceremony-title">Lễ thành hôn</h3>
            <p className="event-time">
              Vào hồi{" "}
              <BlankValue value={wedding.ceremony.time} label="Giờ làm lễ" />
            </p>
            <time className="event-date" dateTime={wedding.ceremony.date}>
              {dateLabel}
            </time>
            <p className="event-lunar">
              Nhằm ngày {wedding.ceremony.lunarDate} âm lịch
            </p>
            <h4>Tại {ceremonyFamily.location.toLowerCase()}</h4>
            <address>{ceremonyFamily.address}</address>
            <a
              className="map-link"
              href={mapsLink(ceremonyFamily.address)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Xem chỉ đường
              <Icon name="arrow" size={15} />
            </a>
          </article>
          <article className="banquet-card" aria-labelledby="banquet-title">
            <h3 id="banquet-title">Tiệc mừng {family.label.toLowerCase()}</h3>
            <p>
              Kính mời quý khách tới dự bữa tiệc thân mật cùng gia đình chúng
              tôi
            </p>
            <div className="banquet-date">
              <span>
                Vào hồi{" "}
                <BlankValue value={family.banquet.time} label="Giờ mời cơm" />
              </span>
              <span>
                Ngày{" "}
                <BlankValue
                  value={displayDate(family.banquet.date)}
                  label="Ngày mời cơm"
                />
              </span>
              <span>
                Âm lịch{" "}
                <BlankValue
                  value={family.banquet.lunarDate}
                  label="Ngày âm lịch mời cơm"
                />
              </span>
            </div>
            <h4>{family.location}</h4>
            <address>{family.address}</address>
            <a
              className="text-button"
              href={mapsLink(family.address)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Xem chỉ đường
              <Icon name="arrow" size={15} />
            </a>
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
              alt={`Ảnh chú rể ${wedding.groom.name}`}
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
              alt={`Ảnh cô dâu ${wedding.bride.name}`}
              className="portrait-photo portrait-bride"
              sizes="(max-width: 500px) 45vw, 225px"
            />
          </article>
        </section>
        <section className="our-story" aria-labelledby="story-title">
          <h2 className="handwriting" id="story-title">
            Our story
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
            Album of love
          </h2>
          <div className="album-grid">
            {wedding.photos.album.map((src, index) => (
              <Photo
                src={src}
                reveal
                alt={`Ảnh cưới ${coupleNames} ${index + 1}`}
                className="album-photo"
                sizes="(max-width: 500px) 47vw, 235px"
                key={index}
              />
            ))}
          </div>
        </section>
        <WishBook side={side} />
        <section className="thank-you" aria-labelledby="thanks-title">
          <Photo
            src={wedding.photos.thankYou}
            alt={`Ảnh cưới ${coupleNames}`}
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="thank-you-caption">
            <h2 id="thanks-title" className="handwriting">
              Thank you
            </h2>
            <p>
              Cảm ơn quý khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện
              diện của quý khách chính là món quà ý nghĩa nhất. Gia đình chúng
              tôi vô cùng trân quý khi được cùng quý khách chia sẻ niềm hạnh
              phúc trong ngày trọng đại này.
            </p>
          </div>
        </section>
      </main>
      <nav className="floating-nav" aria-label="Điều hướng thiệp">
        <a href="#loi-moi" aria-label="Thông tin lễ cưới">
          <Icon name="calendar" size={19} />
        </a>
        <a href="#album" aria-label="Album ảnh cưới">
          <Icon name="heart" size={19} />
        </a>
        <a href="#loi-chuc" aria-label="Gửi lời chúc">
          <Icon name="send" size={19} />
        </a>
      </nav>
    </div>
  );
}
