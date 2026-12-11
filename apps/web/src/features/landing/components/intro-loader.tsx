const SEEN_KEY = "vision-made-intro";

const MARK_SEEN = `try{if(sessionStorage.getItem("${SEEN_KEY}")){document.documentElement.dataset.intro="seen"}else{sessionStorage.setItem("${SEEN_KEY}","1")}}catch(error){document.documentElement.dataset.intro="seen"}`;

export function IntroLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARK_SEEN }} />
      <div aria-hidden="true" className="intro-loader">
        <span className="intro-band intro-band--accent" />
        <span className="intro-band intro-band--ink" />
        <span className="intro-band intro-band--paper">
          <span className="intro-count text-[28vw] leading-[0.8] font-semibold tracking-tighter md:text-[18vw]" />
        </span>
      </div>
    </>
  );
}
