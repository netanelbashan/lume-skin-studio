import { usePathname } from "next/navigation";

/** הכתובת בלי הלוכסן שבסוף, כדי שהשוואות יעבדו גם באתר הסטטי */
export const usePath = () => usePathname().replace(/(.)\/$/, "$1");
