import type { Project } from "./../components/Portfolio";
import pennypath from "./../assets/imgs/pennypath.webp";
import ismael from "./../assets/imgs/ismael.webp";
import zentos from "./../assets/imgs/zentos.webp";
import marcfashion from "./../assets/imgs/marcfashion.webp";
import moneymoon from "./../assets/imgs/moneymoon.webp";
import reelr from "./../assets/imgs/reelr.webp";
import eightBitComputer from "./../assets/imgs/8bitComputerDisplay.webp";
import blehm10 from "./../assets/imgs/blehm10Display.webp";
import designConcepts from "./../assets/imgs/designConcepts.webp";
import lumenRedesign from "./../assets/imgs/lumenRedesign.webp";
import cognidy from "./../assets/imgs/cognidy.webp";
import PennyPath from "../caseStudies/PennyPath/index";
import Reelr from "../caseStudies/Reelr/index";
import Lumen from "../caseStudies/Lumen";
import DesignConcepts from "../caseStudies/DesignConcepts";

export default [
  {
    id: "cognidy",
    img: cognidy,
    title: "Cognidy",
    type: "Side Project",
    date: "December 2025",
    brief:
      "Cognidy is a student helper app that helps users create, organize, and learn notes. Promotes critical thinking so a user can actually learn and retain what they are studying.",
    tab: "software",
  },
  {
    id: "penny_path",
    img: pennypath,
    title: "PennyPath",
    type: "Hackathon Project",
    date: "May 2025",
    brief:
      "PennyPath is a web app that offers smart and personalized AI suggestions based on an estimated budget, location and category.",
    component: PennyPath,
    tab: "software",
  },
  {
    id: "zentos",
    img: zentos,
    title: "Zentos",
    type: "Side Project",
    date: "December 2026",
    brief:
      "Zentos is an expenses and earnings tracking app that helps users see how much they've spent, earned and what's their current balance month by month.",
    tab: "software",
  },
  {
    id: "Reelr",
    img: reelr,
    title: "Reelr",
    type: "Side Project",
    date: "November 2025",
    brief:
      "Reelr is a web app that helps you keep track of movies you love and would watch again, movies that you want to watch or movies that you didn’t like as much. You’ll be able to rate movies from 1 to 5, create custom lists, and even publicly share your lists/movies with friends.",
    component: Reelr,
    tab: "software",
  },
  {
    id: "money_moon",
    img: moneymoon,
    title: "MoneyMoon",
    type: "Side Project",
    date: "April 2024",
    brief:
      "MoneyMoon is a personal financial tracker that allows you to take control of your money. It helps you to create groups of transactions to have a more organized money management.",
    tab: "software",
  },
  {
    id: "marcfashion",
    img: marcfashion,
    title: "Marcfashion",
    type: "Startup Website",
    date: "April 2023",
    brief:
      "Marcfashion is a taylor shop based in Ecuador that creates personalized, modern and hight-quality suits for their clients.",
    tab: "software",
  },
  {
    id: "ismael_sarmiento",
    img: ismael,
    title: "Ismael Sarmiento",
    type: "Website & Business Card",
    date: "February 2025",
    brief:
      "A landing/personal portfolio web for Dr. Ismael Sarmiento, a psychologist based in Cuenca, Ecuador.",
    tab: "software",
  },
  {
    id: "8bit",
    img: eightBitComputer,
    title: "8-bit Computer",
    type: "Side Project",
    date: "July 2025",
    brief: "A Ben Eater 8-bit computer",
    tab: "hardware",
  },
  {
    id: "blehm10",
    img: blehm10,
    title: "blehm10",
    type: "Side Project",
    date: "July 2025",
    brief:
      "A BLE (Bluetooth Low Energy) interface that allows you to send commands to your blehm10 module or other ble devices.",
    tab: "hardware",
  },
  {
    id: "designConcepts",
    img: designConcepts,
    title: "Design Concepts",
    type: "UI Challenge",
    date: "Ongoing",
    brief:
      "A curated collection of my design explorations, featuring a range of visual styles, UI challenges, and creative solutions. This also includes selected work from Daily UI.",
    tab: "ui",
    component: DesignConcepts,
  },
  {
    id: "lumenRedesign",
    img: lumenRedesign,
    title: "Lumen Redesign",
    type: "Redesign Concept",
    date: "January 2023",
    brief:
      "An unofficial UI redesign of an app I used frequently in college. The goal of this project was to identify pain points, rethink interaction patterns, and practice applying user-centered design principles to create a more intuitive and efficient product.",
    tab: "ui",
    component: Lumen,
  },
] as Project[];
