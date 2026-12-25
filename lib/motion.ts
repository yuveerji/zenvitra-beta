// ═══════════════════════════════════════════════════════════════
// ZENVITRA — CENTRALIZED MOTION & INTERACTION TOKENS
// GPU-friendly transforms & opacity. Calm, responsive, purposeful.
// ═══════════════════════════════════════════════════════════════

export const MOTION_DURATION = {
  button: 0.16,      // 160ms tactile button feedback
  icon: 0.18,        // 180ms icon & chevron rotation
  tooltip: 0.15,     // 150ms tooltip enter/exit
  dropdownOpen: 0.21,// 210ms dropdown open
  dropdownClose: 0.17,// 170ms dropdown exit
  modalOpen: 0.29,   // 290ms modal entrance
  modalClose: 0.23,  // 230ms modal exit
  drawerOpen: 0.32,  // 320ms mobile nav / drawer open
  drawerClose: 0.25, // 250ms mobile nav / drawer close
  accordion: 0.28,   // 280ms smooth disclosure expand/collapse
  route: 0.24,       // 240ms subtle page continuity
  section: 0.62,     // 620ms section reveal
  artwork: 0.82,     // 820ms large hero/artwork reveal
} as const;

export const MOTION_EASE = {
  // Decisive ease-out for entrances (fast response, calm settle)
  enter: [0.19, 1, 0.22, 1] as const,
  // Controlled ease-in for exits (decisive dismissal)
  exit: [0.4, 0, 1, 1] as const,
  // Smooth ease-in-out for toggles, accordions & layout transitions
  inOut: [0.4, 0, 0.2, 1] as const,
} as const;

export const MOTION_TRANSITION = {
  button: { duration: MOTION_DURATION.button, ease: MOTION_EASE.inOut },
  dropdownEnter: { duration: MOTION_DURATION.dropdownOpen, ease: MOTION_EASE.enter },
  dropdownExit: { duration: MOTION_DURATION.dropdownClose, ease: MOTION_EASE.exit },
  modalEnter: { duration: MOTION_DURATION.modalOpen, ease: MOTION_EASE.enter },
  modalExit: { duration: MOTION_DURATION.modalClose, ease: MOTION_EASE.exit },
  drawerEnter: { duration: MOTION_DURATION.drawerOpen, ease: MOTION_EASE.enter },
  drawerExit: { duration: MOTION_DURATION.drawerClose, ease: MOTION_EASE.exit },
  accordion: { duration: MOTION_DURATION.accordion, ease: MOTION_EASE.inOut },
  route: { duration: MOTION_DURATION.route, ease: MOTION_EASE.enter },
} as const;

export const BACKDROP_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.22, ease: MOTION_EASE.enter },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: MOTION_EASE.exit },
  },
};

export const MODAL_PANEL_VARIANTS = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: MOTION_TRANSITION.modalEnter,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: MOTION_TRANSITION.modalExit,
  },
};

export const DROPDOWN_VARIANTS = {
  hidden: { opacity: 0, y: -6, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: MOTION_TRANSITION.dropdownEnter,
  },
  exit: {
    opacity: 0,
    y: -5,
    scale: 0.97,
    transition: MOTION_TRANSITION.dropdownExit,
  },
};

export const DRAWER_VARIANTS = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION.drawerEnter,
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: MOTION_TRANSITION.drawerExit,
  },
};
