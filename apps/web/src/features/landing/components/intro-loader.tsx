import { landingCopy } from "../copy";

const SEEN_KEY = "vision-made-intro";

const MARK_SEEN = `try{if(sessionStorage.getItem("${SEEN_KEY}")){document.documentElement.dataset.intro="seen"}else{sessionStorage.setItem("${SEEN_KEY}","1")}}catch(error){document.documentElement.dataset.intro="seen"}`;

export function IntroLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARK_SEEN }} />
      <div aria-hidden="true" className="intro-loader">
        <span className="intro-mark text-sm leading-[0.85] font-extrabold tracking-tighter uppercase">
          <span className="block">{landingCopy.wordmark[0]}</span>
          <span className="block">{landingCopy.wordmark[1]}</span>
        </span>
        <span className="intro-count text-sm font-semibold tabular-nums" />
        <span className="intro-bar" />
      </div>
    </>
  );
}
