"use client";
import Link from "next/link";
import { useState } from "react";
import Brand from "./Logo";

const LINKS = [
  ["Sitemap", "/sitemap.xml"], ["Accessibility", "/accessibility"], ["Health and Safety", "/health-and-safety"],
  ["Privacy Policy", "/privacy-policy"], ["NEWSLETTER"], ["Terms and Conditions", "/terms"], ["Contact Us", "/contact"],
];

export default function Footer() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <footer className="footer" id="footer">
      <div className="flytime-icon"><Link href="/"><Brand /></Link></div>
      <div className="footer-links">
        {LINKS.map(([l, h]) => h
          ? <span key={l}><Link href={h}>{l}</Link></span>
          : <span key={l}><button type="button" onClick={() => { setSent(false); setOpen(true); }}>Join the Newsletter</button></span>)}
      </div>
      <div className="footer-icons">
        <a href="https://www.facebook.com/flytimefest" target="_blank" rel="noreferrer" aria-label="Facebook">
          <svg viewBox="0 0 44.789 46.25" fill="#fff"><path d="M6.561,46.25H21.17V29.81H15.921V24.39H21.17V17.615a6.678,6.678,0,0,1,6.561-6.775h6.561v5.42H29.043a2.671,2.671,0,0,0-2.624,2.71v5.42h7.636l-.875,5.42H26.419V46.25h11.81a6.678,6.678,0,0,0,6.561-6.775V6.775A6.678,6.678,0,0,0,38.229,0H6.561A6.678,6.678,0,0,0,0,6.775v32.7A6.678,6.678,0,0,0,6.561,46.25ZM2.624,6.775A4.007,4.007,0,0,1,6.561,2.71H38.229a4.007,4.007,0,0,1,3.937,4.065v32.7a4.007,4.007,0,0,1-3.937,4.065H29.043V32.52H35.4l1.75-10.84h-8.11V18.97h7.873V8.13H27.731a9.349,9.349,0,0,0-9.185,9.485V21.68H13.3V32.52h5.249V43.54H6.561a4.007,4.007,0,0,1-3.937-4.065Zm0,0" /></svg>
        </a>
        <a href="https://www.instagram.com/flytimefest" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg viewBox="0 0 46.25 46.25" fill="#fff"><path d="M6.775,46.25h32.7a6.783,6.783,0,0,0,6.775-6.775V6.775A6.783,6.783,0,0,0,39.475,0H6.775A6.783,6.783,0,0,0,0,6.775v32.7A6.783,6.783,0,0,0,6.775,46.25ZM2.71,6.775A4.07,4.07,0,0,1,6.775,2.71h32.7A4.07,4.07,0,0,1,43.54,6.775v32.7a4.07,4.07,0,0,1-4.065,4.065H6.775A4.07,4.07,0,0,1,2.71,39.475Zm0,0" /><path d="M133.195,145.39A12.195,12.195,0,1,0,121,133.195,12.209,12.209,0,0,0,133.195,145.39Zm0-21.68a9.485,9.485,0,1,1-9.485,9.485A9.5,9.5,0,0,1,133.195,123.71Zm0,0" transform="translate(-110.07 -110.07)" /><path d="M365.065,69.13A4.065,4.065,0,1,0,361,65.065,4.07,4.07,0,0,0,365.065,69.13Zm0-5.42a1.355,1.355,0,1,1-1.355,1.355A1.357,1.357,0,0,1,365.065,63.71Zm0,0" transform="translate(-328.39 -55.49)" /></svg>
        </a>
        <a href="https://mobile.twitter.com/flytimefest" target="_blank" rel="noreferrer" aria-label="X / Twitter">
          <svg viewBox="0 0 53.331 43.649" fill="#fff"><path d="M53.331,5.83c-3.355.155-3.281.142-3.661.174L51.657.329s-6.2,2.281-7.774,2.689A12.443,12.443,0,0,0,29.229,1.841,10.149,10.149,0,0,0,24.35,12.277,27.07,27.07,0,0,1,6.813,2.4L5.342.636l-1.1,2.019a12.2,12.2,0,0,0-1.3,8.213,11.8,11.8,0,0,0,1.143,3.206l-1.262-.489-.15,2.109a11.252,11.252,0,0,0,1.908,6.689,11.894,11.894,0,0,0,1.486,1.833l-.652-.1.8,2.416a11.747,11.747,0,0,0,6.039,7c-2.816,1.2-5.091,1.958-8.83,3.188L0,37.841l3.16,1.728a33.166,33.166,0,0,0,9.668,3.519c9.35,1.466,19.877.272,26.964-6.111C45.762,31.6,47.721,23.954,47.314,16a4.972,4.972,0,0,1,.929-3.237C49.567,10.991,53.323,5.842,53.331,5.83Zm-7.586,5.057A8.1,8.1,0,0,0,44.2,16.155c.411,8.027-1.774,14.253-6.492,18.5C32.192,39.622,23.3,41.57,13.312,40A24.189,24.189,0,0,1,8.086,38.45a82.868,82.868,0,0,0,9.466-3.891l5.458-2.583-6.026-.386a8.522,8.522,0,0,1-6.767-3.855,10.808,10.808,0,0,0,2.294-.382l5.747-1.6-5.8-1.419A8.631,8.631,0,0,1,7.19,20.667a8.84,8.84,0,0,1-1.143-2.521,14.467,14.467,0,0,0,2.351.375l5.364.531-4.25-3.315A8.946,8.946,0,0,1,6.123,6.31C15.68,16.222,26.9,15.477,28.03,15.739a18.5,18.5,0,0,0-.32-2.65A7.174,7.174,0,0,1,30.864,4.5a9.333,9.333,0,0,1,11.011.912A2.8,2.8,0,0,0,44.44,6.1a21.6,21.6,0,0,0,2.114-.643L45.207,9.3h1.72C46.6,9.741,46.213,10.262,45.744,10.887Zm0,0" /></svg>
        </a>
        <a href="https://open.spotify.com/playlist/1Y1yLUBX1ywbK0gLcGp5WQ?si=OYPL_HNDRTSRqoj698c_Ig" target="_blank" rel="noreferrer" aria-label="Spotify">
          <svg viewBox="0 0 46.25 46.25" fill="#fff"><path d="M23.125,0A23.125,23.125,0,1,0,46.25,23.125,23.175,23.175,0,0,0,23.125,0Zm0,43.54A20.415,20.415,0,1,1,43.54,23.125,20.438,20.438,0,0,1,23.125,43.54Zm0,0" /><path d="M99.066,140.65l.469,2.669a50.61,50.61,0,0,1,28.671,3.355l1.072-2.489A53.321,53.321,0,0,0,99.066,140.65Zm0,0" transform="translate(-90.118 -127.221)" /><path d="M103.136,230.735l-.069.014.532,2.657.068-.014a42.477,42.477,0,0,1,25.871,3.045l1.132-2.462A45.2,45.2,0,0,0,103.136,230.735Zm0,0" transform="translate(-93.756 -209.115)" /><path d="M129.7,320.255l.477,2.668a33.862,33.862,0,0,1,19.494,2.277l1.079-2.486A36.568,36.568,0,0,0,129.7,320.255Zm0,0" transform="translate(-117.987 -290.802)" /></svg>
        </a>
      </div>

      {open && (
        <div className="nl-modal" role="dialog" aria-modal="true" aria-label="Join the newsletter" onClick={() => setOpen(false)}>
          <div className="nl-box" onClick={(e) => e.stopPropagation()}>
            <button className="nl-close" onClick={() => setOpen(false)} aria-label="Close">&times;</button>
            <h2>Join the Newsletter</h2>
            {sent ? <p>You&apos;re in. See you in December.</p> : (
              <form className="nl" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <input type="email" required placeholder="Your email address" aria-label="Email address" />
                <button className="btn btn-grad" type="submit">Join</button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
