// SignatureLogo.jsx
// The handwritten "SB" mark. It signs itself once when the page opens.
// Letterforms drawn from the Whisper typeface (SIL Open Font License), joined and thickened.
import React from "react";

const LETTERS =
  "M50 144Q-3 144 -3 115Q-3 107 -2 105Q4 83 89 38Q173 -6 252 -25Q324 -42 390 -55.5Q456 -69 517 -78Q583 -131 597 -184Q600 -195 600 -204Q600 -243 546 -259Q530 -264 435 -277Q347 -289 313 -304Q269 -324 269 -361Q269 -375 275 -393Q298 -464 427 -539Q569 -622 699 -622Q794 -622 794 -568Q794 -540 767 -498Q756 -481 749 -481Q746 -481 746 -485Q746 -490 752 -500Q767 -524 767 -543Q767 -591 680 -591Q625 -591 573.5 -578.5Q522 -566 472 -543Q366 -492 325 -409Q316 -391 316 -378Q316 -331 447 -311Q554 -296 591 -284Q661 -262 658 -223Q661 -156 584 -87L591 -88Q595 -89 601 -89Q607 -89 615 -89H620Q629 -89 629 -83Q629 -73 610 -72Q605 -71 599 -71Q593 -71 587 -70L561 -67Q500 -19 423 22Q346 63 250 97Q115 144 50 144ZM44 120Q90 120 239 65Q380 16 480 -52Q438 -41 382 -26.5Q326 -12 253 6Q218 14 182 27.5Q146 41 108 58Q31 94 31 113V114Q31 120 44 120ZM725 78Q702 79 681.5 74Q661 69 642 59Q605 38 605 5Q605 -67 776 -140Q784 -151 809 -182Q821 -198 837.5 -218.5Q854 -239 874 -264Q908 -307 938.5 -343Q969 -379 997 -409Q981 -402 966.5 -396.5Q952 -391 938 -387Q940 -389 945.5 -393.5Q951 -398 959 -403Q967 -408 977 -415.5Q987 -423 1000 -431L1054 -467Q1066 -479 1095 -479Q1112 -479 1117 -471Q1117 -470 1117.5 -469.5Q1118 -469 1118 -468Q1118 -459 1101 -445Q1075 -423 1030 -378.5Q985 -334 921 -267Q913 -259 903 -248Q893 -237 882 -223L831 -161Q862 -172 894.5 -181Q927 -190 961 -198Q963 -199 971 -199Q982 -199 982 -195Q982 -188 954 -182Q898 -170 848 -143Q801 -119 788 -97Q756 -53 756 -32Q756 -20 764 -20Q788 -20 808 -37Q816 -42 825 -42Q833 -44 833 -40Q833 -39 831 -37Q761 9 726 9Q707 9 707 -7Q707 -11 708.5 -15.5Q710 -20 712 -27Q717 -39 727 -58.5Q737 -78 751 -104Q627 -46 627 4Q627 27 654 40Q681 53 719 52Q757 50 803 42.5Q849 35 903 21Q990 -1 1033 -21Q1236 -113 1236 -216Q1236 -245 1219.5 -268Q1203 -291 1176 -300Q1114 -264 1073 -249Q1053 -242 1035.5 -238.5Q1018 -235 1002 -235Q966 -235 966 -254Q966 -282 1021 -304Q1075 -325 1147 -325Q1163 -325 1178 -322Q1298 -397 1298 -470Q1298 -522 1241.5 -549Q1185 -576 1083 -576Q1003 -576 905 -540Q778 -494 750 -419Q746 -411 746 -398Q746 -375 759 -356Q773 -337 790 -333Q808 -329 808 -319Q808 -311 793 -314Q762 -320 738 -347.5Q714 -375 714 -404Q714 -419 718 -427Q750 -514 864 -559Q962 -598 1091 -598Q1211 -598 1270 -561Q1328 -525 1322 -465Q1315 -391 1202 -317Q1282 -290 1282 -221Q1282 -96 1068 1Q992 36 906 55Q820 74 725 78ZM1026 -271Q1034 -271 1046.5 -273Q1059 -275 1076 -279Q1112 -288 1148 -306Q1144 -306 1141 -307H1134Q1092 -307 1054 -298Q1013 -289 1013 -277Q1013 -274 1015 -272Q1018 -271 1026 -271Z";
const UNDERLINE =
  "M156 315C546 175 1039 146 1455 96C1091 209 650 277 156 315Z";

export default function SignatureLogo({ className = "" }) {
  // once it has signed, drop the animation so nothing can replay it or leave it hidden
  const [signed, setSigned] = React.useState(false);

  return (
    <svg className={`sig ${signed ? "" : "is-signing"} ${className}`} viewBox="-31 -650 1514 1003" aria-hidden="true">
      <path className="sig-ink" d={LETTERS} fill="currentColor" stroke="currentColor" strokeWidth="20" strokeLinejoin="round" />
      <path className="sig-line" d={UNDERLINE} onAnimationEnd={() => setSigned(true)} />
      <style>{`
        .sig{ display: block; overflow: visible; }
        .sig-line{ fill: var(--sig-accent, #8FB4FF); }
        .is-signing .sig-ink, .is-signing .sig-line{ animation: sig-write .9s cubic-bezier(.6,.1,.3,1) .7s both; transform-box: fill-box; }
        .is-signing .sig-line{ animation-duration: .4s; animation-delay: 1.55s; }
        @keyframes sig-write{ from{ clip-path: inset(-20% 105% -20% -5%); } to{ clip-path: inset(-20% -5% -20% -5%); } }
        @media (prefers-reduced-motion: reduce){ .is-signing .sig-ink, .is-signing .sig-line{ animation: none; } }
      `}</style>
    </svg>
  );
}
