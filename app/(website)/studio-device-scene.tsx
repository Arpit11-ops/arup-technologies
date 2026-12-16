import Image from "next/image";
import { BEOSAM_MOBILE_STOREFRONT } from "@/lib/work";
import styles from "./studio.module.css";

export const studioDeviceScenes = {
  nomorechemfear: {
    device: "lab-tablet",
    scene: "/studio/nomorechemfear-classroom.webp",
    mobileScene: "/studio/nomorechemfear-classroom-600.webp",
    screen: "/work/snapshots/nomorechemfear-desktop.webp",
    mobileScreen: "/studio/nomorechemfear-600.webp",
  },
  "content-studio": {
    device: "office-laptop",
    scene: "/studio/content-studio-operations-office.webp",
    mobileScene: "/studio/content-studio-operations-office-600.webp",
    screen: "/mockups/content-studio.webp",
    mobileScreen: "/studio/content-studio-dashboard-520.webp",
  },
  hrms: {
    device: "hr-monitor",
    scene: "/studio/hrms-workplace.webp",
    mobileScene: "/studio/hrms-workplace-600.webp",
    screen: "/work/hrms-dashboard-sanitized.webp",
    mobileScreen: "/studio/hrms-dashboard-520.webp",
  },
  jkuber: {
    device: "handheld-tablet",
    scene: "/studio/jkuber-held-tablet.webp",
    mobileScene: "/studio/jkuber-held-tablet-600.webp",
    screen: "/work/snapshots/jkuber-desktop.webp",
    mobileScreen: "/studio/jkuber-desktop-520.webp",
  },
  picl: {
    device: "macbook",
    scene: "/studio/picl-macbook-scene.webp",
    mobileScene: "/studio/picl-macbook-scene-600.webp",
    screen: "/work/snapshots/picl-desktop.webp",
    mobileScreen: "/studio/picl-desktop-520.webp",
  },
  beosam: {
    device: "iphone",
    scene: "/studio/beosam-iphone-scene.webp",
    mobileScene: "/studio/beosam-iphone-scene-600.webp",
    screen: BEOSAM_MOBILE_STOREFRONT.src,
    mobileScreen: "/studio/beosam-mobile-360.webp",
  },
} as const;

export type StudioDeviceMockup = (typeof studioDeviceScenes)[keyof typeof studioDeviceScenes];

export const smallPhoneGalleryMedia = "(max-width: 480px) and (max-resolution: 2dppx)";

export function StudioDeviceScene({ mockup, sizes, eager, priority }: {
  mockup: StudioDeviceMockup;
  sizes: string;
  eager?: boolean;
  priority?: boolean;
}) {
  const loading = eager ? "eager" : "lazy";

  return (
    <span className={styles.deviceScene} data-device={mockup.device}>
      <picture className={styles.devicePhoto}>
        <source media={smallPhoneGalleryMedia} srcSet={mockup.mobileScene} />
        <Image
          src={mockup.scene}
          alt=""
          fill
          sizes={sizes}
          loading={loading}
          fetchPriority={priority ? "high" : undefined}
          draggable={false}
        />
      </picture>
      <span className={styles.deviceScreen}>
        <picture className={styles.deviceScreenContent}>
          <source media={smallPhoneGalleryMedia} srcSet={mockup.mobileScreen} />
          <Image src={mockup.screen} alt="" fill sizes={sizes} loading={loading} draggable={false} />
        </picture>
      </span>
    </span>
  );
}
