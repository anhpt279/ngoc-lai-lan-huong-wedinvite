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
import { RsvpForm } from "./rsvp-form";
import { InvitationCover } from "./invitation-cover";
import { GuestName } from "./guest-personalization";
import { GiftBox } from "./gift-box";
import { MusicToggle } from "./music-toggle";

function BlankValue({
  value,
  label,
  jp,
}: {
  value: string;
  label: string;
  jp: boolean;
}) {
  return (
    <span
      className={value ? "" : "blank-value"}
      aria-label={
        value ? undefined : jp ? `${label}（未定）` : `${label} để trống`
      }
    >
      {value || "\u00a0"}
    </span>
  );
}

function formatJapaneseDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

function formatJapaneseTime(time: string) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) return time;
  return `${Number(match[1])}時${match[2] === "00" ? "" : `${Number(match[2])}分`}`;
}

export function WeddingPage({
  side,
  jp = false,
}: {
  side: WeddingSide;
  jp?: boolean;
}) {
  const family = wedding.sides[side];
  const schedule = family.banquet;
  const parties = getWeddingParties(side);
  const [first, second] = parties;
  const coupleNames = `${first.person.shortName} & ${second.person.shortName}`;
  const familyLabel = jp
    ? side === "nha-gai"
      ? "新婦側"
      : "新郎側"
    : family.label;
  const ceremonyName = jp
    ? side === "nha-gai"
      ? "新婦側の結婚式"
      : "結婚式"
    : family.ceremonyName;
  const locationName = jp
    ? side === "nha-gai"
      ? "新婦の実家"
      : "新郎の実家"
    : family.location;
  const address = jp
    ? side === "nha-gai"
      ? "ベトナム・フンイエン省ティエンティエン社ディンカオ村3番地"
      : "ベトナム・タインホア省トゥオンリン社クインティエン村マンノン通り237番地"
    : family.address;
  const coupleTitle = (
    <>
      <span className="couple-name">{first.person.shortName}</span>
      <span className="name-heart" aria-hidden="true">
        <Icon name="heart" />
      </span>
      <span className="sr-only">{jp ? "と" : " và "}</span>
      <span className="couple-name">{second.person.shortName}</span>
    </>
  );
  const dateLabel = jp
    ? formatJapaneseDate(schedule.date)
    : displayDate(schedule.date).replaceAll(" / ", ".");
  const eventTime = jp ? formatJapaneseTime(schedule.time) : schedule.time;
  const lunarDate = jp
    ? `ベトナム暦 ${schedule.lunarDate.split(" / ")[2]}年${Number(schedule.lunarDate.split(" / ")[1])}月${Number(schedule.lunarDate.split(" / ")[0])}日`
    : schedule.lunarDate;

  return (
    <div className="wedding-sheet">
      <div className="ambient-background" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span className="ambient-petal" key={index} />
        ))}
      </div>
      <InvitationCover
        names={coupleTitle}
        date={dateLabel}
        initials={side === "nha-gai" ? ["H", "A"] : ["A", "H"]}
        jp={jp}
      />
      <main id="main">
        <section className="cover-photo" aria-labelledby="couple-names">
          <Photo
            src={wedding.photos.hero}
            alt={
              jp
                ? `${coupleNames}のウェディングフォト`
                : `Ảnh cưới ${coupleNames}`
            }
            className="cover-image"
            priority
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="cover-caption">
            <h1 id="couple-names" className="handwriting" tabIndex={-1}>
              {coupleTitle}
            </h1>
            <p>{jp ? "この日をお忘れなく" : "Save the date"}</p>
            <time dateTime={schedule.date}>{dateLabel}</time>
          </div>
        </section>
        <section
          className="countdown-section"
          aria-label={
            jp
              ? `${familyLabel}の披露宴までのカウントダウン`
              : `Đếm ngược đến tiệc mừng ${family.label.toLowerCase()}`
          }
        >
          <p>
            {jp ? (
              <>私たちが夫婦になる日まで</>
            ) : (
              <>
                We will become
                <br />
                husband and wife in
              </>
            )}
          </p>
          <Countdown date={schedule.date} time={schedule.time} jp={jp} />
        </section>
        <section
          className="scrapbook"
          aria-label={jp ? "ふたりの思い出の写真" : "Ảnh kỷ niệm của đôi mình"}
        >
          <div className="paper-outline" aria-hidden="true" />
          <div className="scrapbook-photo scrapbook-photo-one">
            <Photo
              src={wedding.photos.collage[0]}
              reveal
              alt={
                jp
                  ? `新婦 ${wedding.bride.name}の写真`
                  : `Ảnh cô dâu ${wedding.bride.name}`
              }
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <div className="scrapbook-photo scrapbook-photo-two">
            <Photo
              src={wedding.photos.collage[1]}
              reveal
              alt={
                jp
                  ? `新郎 ${wedding.groom.name}の写真`
                  : `Ảnh chú rể ${wedding.groom.name}`
              }
              sizes="(max-width: 500px) 40vw, 200px"
            />
          </div>
          <span className="paper-tape tape-one" aria-hidden="true" />
          <span className="paper-tape tape-two" aria-hidden="true" />
          <span className="scrapbook-heart" aria-hidden="true">
            ♡
          </span>
        </section>
        <section
          className="married-banner"
          aria-label={jp ? "結婚しました" : "Just married"}
        >
          <Photo
            src={wedding.photos.banner}
            alt={jp ? "ふたりのウェディングフォト" : "Ảnh cưới của đôi mình"}
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="married-caption">
            {jp ? (
              <span>結婚しました</span>
            ) : (
              <>
                <span className="handwriting">Just</span>
                <span>married</span>
              </>
            )}
          </div>
        </section>
        <section
          className="invitation"
          id="loi-moi"
          aria-labelledby="invitation-title"
        >
          <h2 id="invitation-title">
            {jp ? "謹んでご招待申し上げます" : "Trân trọng kính mời"}
            <span className="invitation-guest">
              <GuestName jp={jp} />
              {jp ? " 様" : ""}
            </span>
            {jp
              ? "、私たちの結婚式にぜひお越しください。"
              : `đến dự ${family.ceremonyName.toLowerCase()} cùng gia đình chúng tôi`}
          </h2>
          <div className="families">
            {parties.map(({ person, family }) => (
              <article key={family.label}>
                <h3>
                  {jp
                    ? family.label === "Nhà gái"
                      ? "新婦のご家族"
                      : "新郎のご家族"
                    : family.label}
                </h3>
                <p>
                  {jp ? "父 " : "Ông "}
                  {person.father}
                  <br />
                  {jp ? "母 " : "Bà "}
                  {person.mother}
                </p>
                <address>
                  {jp
                    ? family.label === "Nhà gái"
                      ? "ベトナム・フンイエン省ティエンティエン社ディンカオ村3番地"
                      : "ベトナム・タインホア省トゥオンリン社クインティエン村マンノン通り237番地"
                    : family.address}
                </address>
              </article>
            ))}
          </div>
          <div className="invitation-names handwriting">
            <span>{first.person.name}</span>
            <span className="names-heart" aria-hidden="true">
              <Icon name="heart" size={25} />
            </span>
            <span className="sr-only">{jp ? "と" : "và"}</span>
            <span>{second.person.name}</span>
          </div>
          <article className="event-card" aria-labelledby="ceremony-title">
            <h3 id="ceremony-title">{ceremonyName}</h3>
            <p className="event-time">
              {jp ? "受付開始 " : "Đón khách lúc "}
              <BlankValue
                value={eventTime}
                label={
                  jp
                    ? "受付開始時刻"
                    : `Giờ đón khách ${family.label.toLowerCase()}`
                }
                jp={jp}
              />
            </p>
            <time className="event-date" dateTime={schedule.date}>
              {dateLabel}
            </time>
            <p className="event-lunar">
              {jp
                ? lunarDate
                : `Nhằm ngày ${schedule.lunarDate} âm lịch`}
            </p>
            <section
              className="banquet-details"
              aria-labelledby="banquet-title"
            >
              <h4 id="banquet-title">
                {jp
                  ? `${familyLabel}の披露宴`
                  : `Tiệc mừng ${family.label.toLowerCase()}`}
              </h4>
              <div className="banquet-date">
                <span>
                  {jp ? "時刻 " : "Vào hồi "}
                  <BlankValue
                    value={eventTime}
                    label={jp ? "披露宴の時刻" : "Giờ mời cơm"}
                    jp={jp}
                  />
                </span>
                <span>
                  {jp ? "日付 " : "Ngày "}
                  <BlankValue
                    value={dateLabel}
                    label={jp ? "披露宴の日付" : "Ngày mời cơm"}
                    jp={jp}
                  />
                </span>
                <span>
                  {jp ? "ベトナム暦 " : "Âm lịch "}
                  <BlankValue
                    value={jp ? lunarDate : schedule.lunarDate}
                    label={jp ? "旧暦の日付" : "Ngày âm lịch mời cơm"}
                    jp={jp}
                  />
                </span>
              </div>
            </section>
            <div className="event-location">
              <h4>
                {jp
                  ? `会場：${locationName}`
                  : `Tại ${family.location.toLowerCase()}`}
              </h4>
              <address>{address}</address>
              <a
                className="map-link"
                href={family.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {jp ? "地図を見る" : "Xem chỉ đường"}
                <Icon name="arrow" size={15} />
              </a>
            </div>
          </article>
        </section>
        <RsvpForm side={side} jp={jp} />
        <section
          className="couple-portraits"
          id="chung-minh"
          aria-label={jp ? "新郎と新婦" : "Chú rể và cô dâu"}
        >
          <article className="portrait-row">
            <Photo
              src={wedding.photos.groom}
              reveal
              alt={
                jp
                  ? `新郎 ${wedding.groom.name}の写真`
                  : `Ảnh chú rể ${wedding.groom.name}`
              }
              className="portrait-photo portrait-groom"
              sizes="(max-width: 500px) 45vw, 225px"
            />
            <div className="portrait-caption">
              <h2 className="handwriting">{jp ? "新郎" : "Chú rể"}</h2>
              <p>{wedding.groom.shortName}</p>
            </div>
          </article>
          <article className="portrait-row portrait-row-bride">
            <div className="portrait-caption">
              <h2 className="handwriting">{jp ? "新婦" : "Cô dâu"}</h2>
              <p>{wedding.bride.shortName}</p>
            </div>
            <Photo
              src={wedding.photos.bride}
              reveal
              alt={
                jp
                  ? `新婦 ${wedding.bride.name}の写真`
                  : `Ảnh cô dâu ${wedding.bride.name}`
              }
              className="portrait-photo portrait-bride"
              sizes="(max-width: 500px) 45vw, 225px"
            />
          </article>
        </section>
        <section className="our-story" aria-labelledby="story-title">
          <h2 className="handwriting" id="story-title">
            {jp ? "ふたりの物語" : "Our story"}
          </h2>
          <p>
            {jp
              ? "これからふたりで新しい人生を歩み、手を取り合って愛を育み、ふたりだけの家庭を築いていきます。この大切な日に、いつもそばで支え、温かい想いを寄せてくださる家族や友人の皆さまと一緒に過ごし、笑顔と祝福を分かち合えたらと願っています。"
              : wedding.story}
          </p>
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
            {jp ? "愛のアルバム" : "Album of love"}
          </h2>
          <div className="album-grid">
            {wedding.photos.album.map((photo, index) => (
              <Photo
                src={photo.src}
                reveal
                alt={
                  jp
                    ? `${coupleNames}のウェディングフォト ${index + 1}`
                    : `Ảnh cưới ${coupleNames} ${index + 1}`
                }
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
        <WishBook side={side} jp={jp} />
        <GiftBox
          groomName={wedding.groom.name}
          brideName={wedding.bride.name}
          groomQr={wedding.photos.giftQr[0]}
          brideQr={wedding.photos.giftQr[1]}
          jp={jp}
        />
        <section className="thank-you" aria-labelledby="thanks-title">
          <Photo
            src={wedding.photos.thankYou}
            alt={
              jp
                ? `${coupleNames}のウェディングフォト`
                : `Ảnh cưới ${coupleNames}`
            }
            sizes="(max-width: 500px) 100vw, 500px"
          />
          <div className="photo-shade" aria-hidden="true" />
          <div className="thank-you-caption">
            <h2 id="thanks-title" className="handwriting">
              {jp ? "ありがとうございます" : "Thank you"}
            </h2>
            <p>
              {jp
                ? "私たちや家族に温かいお気持ちを寄せてくださり、ありがとうございます。皆さまにお越しいただけることが、何よりの贈り物です。この大切な日に皆さまと幸せを分かち合えることを、心よりうれしく思います。"
                : "Cảm ơn quý khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của quý khách chính là món quà ý nghĩa nhất. Gia đình chúng tôi vô cùng trân quý khi được cùng quý khách chia sẻ niềm hạnh phúc trong ngày trọng đại này."}
            </p>
          </div>
        </section>
      </main>
      <MusicToggle jp={jp} />
    </div>
  );
}
