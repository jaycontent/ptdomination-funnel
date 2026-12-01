"use client";

import { CheckCircle2, Instagram } from "lucide-react";
import { useFbTrack } from "@/lib/useFbTrack";
import styles from "./thanks.module.css";

const INSTAGRAM_URL = "https://www.instagram.com/therealbrianmark/";

export default function WaitlistThanksPage() {
  useFbTrack("Lead");

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <div className={styles.badge}>
          <CheckCircle2 size={38} strokeWidth={2.5} />
        </div>
        <h1>You&rsquo;re On The List</h1>
        <p className={styles.sub}>
          Your application for Content to Cash is in. Keep an eye on your email &mdash; our team
          reviews these personally and will reach out.
        </p>

        <div className={styles.card}>
          <h2>What happens next</h2>
          <p>
            Someone from the team goes through every application. If it looks like a fit, you&rsquo;ll
            hear from us about the next steps.
          </p>
          <p>
            We&rsquo;ll also email you the moment the <strong>next live training</strong> is
            scheduled, so you get first notice when dates go up.
          </p>
        </div>

        <a className={styles.igBtn} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <Instagram size={18} strokeWidth={2.5} />
          Follow @therealbrianmark
        </a>

        <p className={styles.foot}>
          Six posts a day, seven days a week &mdash; the content system itself, in action.
        </p>
      </div>
    </div>
  );
}
