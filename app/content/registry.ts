import coffeeDev from "./projects/coffee-dev.mdx";
import { detail as coffeeDevDetail } from "./projects/coffee-dev.mdx";
import cosmographer from "./projects/cosmographer.mdx";
import { detail as cosmographerDetail } from "./projects/cosmographer.mdx";
import skills from "./projects/skills.mdx";
import { detail as skillsDetail } from "./projects/skills.mdx";
import baton from "./projects/baton.mdx";
import { detail as batonDetail } from "./projects/baton.mdx";
import theAiStorySoFar from "./articles/the-ai-story-so-far.mdx";
import { detail as theAiStorySoFarDetail } from "./articles/the-ai-story-so-far.mdx";
import makingTheSwitch from "./articles/making-the-switch.mdx";
import { detail as makingTheSwitchDetail } from "./articles/making-the-switch.mdx";
import deathSpiral from "./articles/death-spiral.mdx";
import { detail as deathSpiralDetail } from "./articles/death-spiral.mdx";
import playingWithFirebase from "./articles/playing-with-firebase.mdx";
import { detail as playingWithFirebaseDetail } from "./articles/playing-with-firebase.mdx";
import theIInAi from "./articles/the-i-in-ai.mdx";
import { detail as theIInAiDetail } from "./articles/the-i-in-ai.mdx";
import aiGotYouBro from "./articles/ai-got-you-bro.mdx";
import { detail as aiGotYouBroDetail } from "./articles/ai-got-you-bro.mdx";
import theRetroactiveSorry from "./articles/the-retroactive-sorry.mdx";
import { detail as theRetroactiveSorryDetail } from "./articles/the-retroactive-sorry.mdx";
import followingTheHerd from "./articles/following-the-herd.mdx";
import { detail as followingTheHerdDetail } from "./articles/following-the-herd.mdx";
import artemis from "./shelf/artemis.mdx";
import { detail as artemisDetail } from "./shelf/artemis.mdx";
import duneSaga from "./shelf/dune-saga.mdx";
import { detail as duneSagaDetail } from "./shelf/dune-saga.mdx";
import icqrTree from "./shelf/icqr-tree.mdx";
import { detail as icqrTreeDetail } from "./shelf/icqr-tree.mdx";
import slopGrenade from "./shelf/slop-grenade.mdx";
import { detail as slopGrenadeDetail } from "./shelf/slop-grenade.mdx";
import techExtinctions from "./shelf/tech-extinctions.mdx";
import { detail as techExtinctionsDetail } from "./shelf/tech-extinctions.mdx";
import techRejectsPilotEpisode from "./shelf/tech-rejects-pilot-episode.mdx";
import { detail as techRejectsPilotEpisodeDetail } from "./shelf/tech-rejects-pilot-episode.mdx";
import linkLowdown from "./shelf/link-lowdown.mdx";
import { detail as linkLowdownDetail } from "./shelf/link-lowdown.mdx";
import projectHailMary from "./shelf/project-hail-mary.mdx";
import { detail as projectHailMaryDetail } from "./shelf/project-hail-mary.mdx";
import readyPlayerOneAndTwo from "./shelf/ready-player-one-and-two.mdx";
import { detail as readyPlayerOneAndTwoDetail } from "./shelf/ready-player-one-and-two.mdx";
import theMartian from "./shelf/the-martian.mdx";
import { detail as theMartianDetail } from "./shelf/the-martian.mdx";
import type { ProjectContentModule, WritingContentModule } from "./types";

export const projectContent: Record<string, ProjectContentModule> = {
  "coffee-dev": {
    default: coffeeDev,
    detail: coffeeDevDetail,
  },
  cosmographer: {
    default: cosmographer,
    detail: cosmographerDetail,
  },
  skills: {
    default: skills,
    detail: skillsDetail,
  },
  baton: {
    default: baton,
    detail: batonDetail,
  },
};

export const articleContent: Record<string, WritingContentModule> = {
  "following-the-herd": {
    default: followingTheHerd,
    detail: followingTheHerdDetail,
  },
  "the-retroactive-sorry": {
    default: theRetroactiveSorry,
    detail: theRetroactiveSorryDetail,
  },
  "ai-got-you-bro": {
    default: aiGotYouBro,
    detail: aiGotYouBroDetail,
  },
  "the-i-in-ai": {
    default: theIInAi,
    detail: theIInAiDetail,
  },
  "making-the-switch": {
    default: makingTheSwitch,
    detail: makingTheSwitchDetail,
  },
  "playing-with-firebase": {
    default: playingWithFirebase,
    detail: playingWithFirebaseDetail,
  },
  "death-spiral": {
    default: deathSpiral,
    detail: deathSpiralDetail,
  },
  "the-ai-story-so-far": {
    default: theAiStorySoFar,
    detail: theAiStorySoFarDetail,
  },
};

export const shelfContent: Record<string, WritingContentModule> = {
  artemis: {
    default: artemis,
    detail: artemisDetail,
  },
  "dune-saga": {
    default: duneSaga,
    detail: duneSagaDetail,
  },
  "icqr-tree": {
    default: icqrTree,
    detail: icqrTreeDetail,
  },
  "link-lowdown": {
    default: linkLowdown,
    detail: linkLowdownDetail,
  },
  "project-hail-mary": {
    default: projectHailMary,
    detail: projectHailMaryDetail,
  },
  "ready-player-one-and-two": {
    default: readyPlayerOneAndTwo,
    detail: readyPlayerOneAndTwoDetail,
  },
  "slop-grenade": {
    default: slopGrenade,
    detail: slopGrenadeDetail,
  },
  "tech-extinctions": {
    default: techExtinctions,
    detail: techExtinctionsDetail,
  },
  "tech-rejects-pilot-episode": {
    default: techRejectsPilotEpisode,
    detail: techRejectsPilotEpisodeDetail,
  },
  "the-martian": {
    default: theMartian,
    detail: theMartianDetail,
  },
};
