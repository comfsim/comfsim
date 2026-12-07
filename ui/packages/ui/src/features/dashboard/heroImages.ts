import anniversary from "./hero/anniversary.jpg";
import bilibili10m from "./hero/bilibili-10m.png";
import christmas2021 from "./hero/christmas-2021.png";
import ganyu from "./hero/ganyu.jpg";
import ganyuLiyueHarbor from "./hero/ganyu-liyue-harbor.png";
import version24 from "./hero/version-2-4.jpg";
import outonastrollwithnoelle from "./hero/out-on-a-stroll-with-noelle.jpg";
// @ts-ignore - fails to consider webp even after adding to ../../declare.d.ts
import noellelumine2022 from "./hero/noelle-lumine-2022.webp";
// @ts-ignore - fails to consider webp even after adding to ../../declare.d.ts
import birthdaymarch2022 from "./hero/birthday-march-2022.webp";

export type HeroImage = {
	id: string;
	name: string;
	src: string;
	credit: {
		name: string;
		url: string;
	};
	knobs?: Record<string, string>;
};

export const HERO_IMAGES: HeroImage[] = [
	{ id: "outonastrollwithnoelle", name: "Out on a stroll with Noelle", src: outonastrollwithnoelle, credit: { name: "artsysiddd", url: "https://cara.app/artsysiddd" } },
	{ id: "noellelumine2022", name: "Noelle Lumine TPRTG 2022", src: noellelumine2022, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{ id: "birthdaymarch2022", name: "Birthday March 2022", src: birthdaymarch2022, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{ id: "anniversary", name: "Anniversary", src: anniversary, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{ id: "ganyu", name: "Ganyu", src: ganyu, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{
		id: "ganyu-liyue-harbor",
		name: "Ganyu · Liyue Harbor",
		src: ganyuLiyueHarbor,
	  credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" }
	},
	{ id: "version-2-4", name: "Version 2.4", src: version24, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{ id: "bilibili-10m", name: "Bilibili 10M", src: bilibili10m, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
	{ id: "christmas-2021", name: "Christmas 2021", src: christmas2021, credit: { name: "miHoYo", url: "https://www.hoyoverse.com/" } },
];

export const DEFAULT_HERO_ID = "outonastrollwithnoelle";

export function getHero(id: string = DEFAULT_HERO_ID): HeroImage {
	return (
		HERO_IMAGES.find((h) => h.id === id) ??
		HERO_IMAGES.find((h) => h.id === DEFAULT_HERO_ID) ??
		HERO_IMAGES[0]
	);
}
