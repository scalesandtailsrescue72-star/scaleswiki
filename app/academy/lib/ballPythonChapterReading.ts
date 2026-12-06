import CommonMistakesTroubleshooting from "@/app/guides/ball-python/common-mistakes-troubleshooting/ChapterContent";
import EnclosureDesign from "@/app/guides/ball-python/enclosure-design/ChapterContent";
import FeedingNutrition from "@/app/guides/ball-python/feeding-nutrition/ChapterContent";
import HandlingBehavior from "@/app/guides/ball-python/handling-behavior/ChapterContent";
import HealthPreventiveCare from "@/app/guides/ball-python/health-preventive-care/ChapterContent";
import HeatingTemperature from "@/app/guides/ball-python/heating-temperature/ChapterContent";
import HumidityHydration from "@/app/guides/ball-python/humidity-hydration/ChapterContent";
import Introduction from "@/app/guides/ball-python/introduction/ChapterContent";
import IsABallPythonRightForYou from "@/app/guides/ball-python/is-a-ball-python-right-for-you/ChapterContent";
import LightingUvb from "@/app/guides/ball-python/lighting-uvb/ChapterContent";
import NaturalHistory from "@/app/guides/ball-python/natural-history/ChapterContent";
import PreparingBeforeYouBuy from "@/app/guides/ball-python/preparing-before-you-buy/ChapterContent";
import QuarantineBiosecurity from "@/app/guides/ball-python/quarantine-biosecurity/ChapterContent";
import SelectingAHealthyBallPython from "@/app/guides/ball-python/selecting-a-healthy-ball-python/ChapterContent";
import SubstrateMaintenance from "@/app/guides/ball-python/substrate-maintenance/ChapterContent";

const chapters: Record<string, React.ComponentType | undefined> = {
  "/guides/ball-python/common-mistakes-troubleshooting": CommonMistakesTroubleshooting,
  "/guides/ball-python/enclosure-design": EnclosureDesign,
  "/guides/ball-python/feeding-nutrition": FeedingNutrition,
  "/guides/ball-python/handling-behavior": HandlingBehavior,
  "/guides/ball-python/health-preventive-care": HealthPreventiveCare,
  "/guides/ball-python/heating-temperature": HeatingTemperature,
  "/guides/ball-python/humidity-hydration": HumidityHydration,
  "/guides/ball-python/introduction": Introduction,
  "/guides/ball-python/is-a-ball-python-right-for-you": IsABallPythonRightForYou,
  "/guides/ball-python/lighting-uvb": LightingUvb,
  "/guides/ball-python/natural-history": NaturalHistory,
  "/guides/ball-python/preparing-before-you-buy": PreparingBeforeYouBuy,
  "/guides/ball-python/quarantine-biosecurity": QuarantineBiosecurity,
  "/guides/ball-python/selecting-a-healthy-ball-python": SelectingAHealthyBallPython,
  "/guides/ball-python/substrate-maintenance": SubstrateMaintenance,
};

export function getBallPythonChapterReading(guideHref: string) {
  const Chapter = chapters[guideHref];
  if (!Chapter) throw new Error('Missing Ball Python chapter reading for ' + guideHref);
  return Chapter;
}
