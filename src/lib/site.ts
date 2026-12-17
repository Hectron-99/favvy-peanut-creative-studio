import hairBeadBobFront from "@/assets/hair-bead-bob-front.asset.json";
import hairBeadBobSide from "@/assets/hair-bead-bob-side.asset.json";
import hairCurlyBob from "@/assets/hair-curly-bob.asset.json";
import hairHeartBraidsBun from "@/assets/hair-heart-braids-bun.asset.json";
import hairHighBunBack from "@/assets/hair-high-bun-back.asset.json";
import hairHighBunSide from "@/assets/hair-high-bun-side.asset.json";
import hairOrangeBunSwirl from "@/assets/hair-orange-bun-swirl.asset.json";
import hairSwirlCornrow from "@/assets/hair-swirl-cornrow.asset.json";
import hairZigzagCornrow from "@/assets/hair-zigzag-cornrow.asset.json";
import makeupPortrait from "@/assets/makeup-portrait.jpg.asset.json";
import actingPortrait from "@/assets/acting-portrait.jpg.asset.json";

export const phone = "09060216385";
export const whatsappUrl = "https://wa.me/2349060216385";

export const pages = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/small-chops", label: "Small Chops" },
  { to: "/cakes", label: "Cakes" },
  { to: "/hair", label: "Hair" },
  { to: "/makeup", label: "Makeup" },
  { to: "/entertainment", label: "Entertainment" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export type ServicePath = "/small-chops" | "/cakes" | "/hair" | "/makeup" | "/entertainment";

export type Service = {
  to: ServicePath;
  title: string;
  short: string;
  photo: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  intro: string;
  items: string[];
  extraTitle?: string;
  extra?: string[];
};

export const hairPhotos = [
  { caption: "Beaded bob — front view", image: hairBeadBobFront.url, width: 720, height: 1279 },
  { caption: "Beaded bob — side view", image: hairBeadBobSide.url, width: 720, height: 1279 },
  { caption: "Curly bob", image: hairCurlyBob.url, width: 720, height: 820 },
  { caption: "Heart braids bun", image: hairHeartBraidsBun.url, width: 720, height: 1279 },
  { caption: "High bun — back view", image: hairHighBunBack.url, width: 720, height: 1279 },
  { caption: "High bun — side view", image: hairHighBunSide.url, width: 720, height: 1060 },
  { caption: "Orange bun swirl", image: hairOrangeBunSwirl.url, width: 720, height: 1279 },
  { caption: "Swirl cornrow", image: hairSwirlCornrow.url, width: 720, height: 1279 },
  { caption: "Zigzag cornrow", image: hairZigzagCornrow.url, width: 720, height: 1279 },
] as const;

const featuredHairPhoto = hairPhotos[0];

export const services: Service[] = [
  {
    to: "/small-chops",
    title: "Small Chops & Snacks",
    short: "Fresh, tasty small chops and party trays made for every kind of gathering.",
    photo: "Photo — small chops tray",
    image: "/images/small-chops.jpg",
    intro: "Small-chop packages and food trays for birthdays, weddings, parties, meetings and ceremonies.",
    items: ["Samosa", "Puff-puff", "Nigerian meat pie", "Sausage rolls", "Fish rolls", "Chin chin", "Buns", "Doughnuts", "Scotch eggs", "Coconut candy", "Plantain chips", "Popcorn", "Mini pizza", "Mini burgers", "Chicken wings", "Grilled chicken", "Peppered gizzard", "Peppered meat", "Barbecue", "Fish fingers", "Sweet potato fries", "Yam chips"],
  },
  {
    to: "/cakes",
    title: "Cakes & Decoration",
    short: "Beautiful, delicious cakes designed around your celebration.",
    photo: "Photo — decorated cake",
    image: "/images/birthday-cake.jpg",
    intro: "Celebration cakes and customized designs, made to suit your moment and your taste.",
    items: ["Birthday cakes", "Wedding cakes", "Anniversary cakes", "Graduation cakes", "Baby shower cakes", "Bridal shower cakes", "Children's birthday cakes", "Corporate cakes", "Customized cakes and designs"],
    extraTitle: "Flavors",
    extra: ["Chocolate", "Vanilla", "Red velvet", "Fruit", "Buttercream", "Fondant"],
  },
  {
    to: "/hair",
    title: "Hair Dressing & Styling",
    short: "Neat braids, wigs, natural styles and hair care for every look.",
    photo: featuredHairPhoto.caption,
    image: featuredHairPhoto.image,
    imageWidth: featuredHairPhoto.width,
    imageHeight: featuredHairPhoto.height,
    intro: "Professional hairstyling, wig services and hair care delivered with neatness and creativity.",
    items: ["Braiding", "Knotless braids", "Ghana weaving", "Cornrows", "All-back hairstyles", "Twist hairstyles", "Crochet braids", "Wig installation", "Wig styling", "Wig revamping", "Hair washing", "Hair treatment", "Hair packing", "Ponytail styling", "Natural hair styling", "Hair attachment styling", "Hair fixing and maintenance"],
  },
  {
    to: "/makeup",
    title: "Makeup & Beauty",
    short: "Soft, natural, glam and creative makeup for your special occasions.",
    photo: "Makeup & beauty portrait",
    image: makeupPortrait.url,
    imageWidth: 135,
    imageHeight: 185,
    intro: "Beauty is about confidence, creativity and expressing yourself. We offer makeup services for different occasions.",
    items: ["Birthday makeup", "Bridal makeup", "Traditional wedding makeup", "Casual makeup", "Dinner makeup", "Photoshoot makeup", "Graduation makeup", "Party makeup", "Natural makeup", "Glam makeup", "Soft makeup", "Stage/theatrical makeup", "Creative makeup", "Special occasion makeup"],
  },
  {
    to: "/entertainment",
    title: "Acting & Entertainment",
    short: "Expressive acting, drama and storytelling for screen, stage and social media.",
    photo: "Acting and storytelling portrait",
    image: actingPortrait.url,
    imageWidth: 131,
    imageHeight: 138,
    intro: "Beyond business, Favvy Peanut is also a creative entertainment brand. We are passionate about acting, storytelling, theatre and film production.",
    items: ["Acting in movies", "Drama/stage performances", "Nollywood productions", "Short films", "Emotional acting", "Educational drama", "Inspirational storytelling", "Theatre performances", "Skits/creative videos", "Character interpretation", "Script development", "Social media entertainment", "Promotional acting/advertisements"],
  },
];

export const reasons = ["Quality and customer satisfaction", "Creativity and originality", "Neatness and professionalism", "Affordable and valuable services", "Delicious and fresh products", "Beautiful cake designs", "Excellent beauty services", "Passion for entertainment"];

export function getService(to: ServicePath): Service {
  const service = services.find((s) => s.to === to);
  if (!service) throw new Error(`Unknown service ${to}`);
  return service;
}

export function pageHead(title: string, description: string) {
  const full = `${title} | Favvy Enterprises`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
