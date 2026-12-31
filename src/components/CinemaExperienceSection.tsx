import { assetUrl, READER_POINTS, VIDEO_POINTS } from '../data/siteData';

export function CinemaExperienceSection() {
  return (
    <section id="cinema" className="cinema-band" aria-label="沉浸式漫画阅读与高清动漫播放">
      <div className="jc-wrap">
        {/* Part A: Immersive Reader */}
        <div className="cinema-reader-split">
          <div className="cinema-reader-stage reveal-on-scroll">
            <img
              src={assetUrl('mockups/reader-dark.jpg')}
              alt="JoyComic 深色沉浸式漫画阅读器界面"
              width={768}
              height={1376}
              loading="lazy"
              className="cinema-reader-img"
            />
          </div>

          <div className="reveal-on-scroll" style={{ ['--reveal-delay' as string]: '100ms' }}>
            <p className="section-label">02 / Reader</p>
            <h2 className="section-heading">打开就是画面，工具栏退居幕后。</h2>
            <p className="section-desc">
              轻点呼出半透明悬浮控制条，切模式、调亮度、跳章节一气呵成；放手后整个屏幕只留给漫画本身。
            </p>

            <div className="cinema-points">
              {READER_POINTS.map((item) => (
                <div key={item.title} className="cinema-point-item">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part B: 1080P Widescreen Video Player */}
        <div className="cinema-video-block">
          <div className="cinema-video-head reveal-on-scroll">
            <div>
              <p className="section-label">03 / Cinema</p>
              <h2 className="section-heading">高清追番，换线全屏都稳得住。</h2>
            </div>
            <p className="section-desc">
              内置原画视频播放器，支持 1080P 多清晰度切换与智能线路接力，看番和追漫用一套界面就够了。
            </p>
          </div>

          <div className="cinema-video-stage reveal-on-scroll" style={{ ['--reveal-delay' as string]: '80ms' }}>
            <img
              src={assetUrl('mockups/video-landscape.jpg')}
              alt="JoyComic 1080P 横屏高清动漫播放器界面"
              width={1344}
              height={756}
              loading="lazy"
              className="cinema-video-img"
            />
          </div>

          <div className="cinema-video-strip">
            {VIDEO_POINTS.map((item, idx) => (
              <div
                key={item.title}
                className="cinema-video-col reveal-on-scroll"
                style={{ ['--reveal-delay' as string]: `${idx * 90}ms` }}
              >
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
