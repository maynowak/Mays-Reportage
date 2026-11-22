import type { Locale } from '../../i18n/types';
import type { Story } from '../../story/types';
import { phagenStory } from './bakteriophagen.story';
import { phagenStoryEn } from './bakteriophagen.story.en';

const stories: Record<Locale, Record<string, Story>> = {
  de: { [phagenStory.slug]: phagenStory },
  en: { [phagenStoryEn.slug]: phagenStoryEn },
};

export function getStory(locale: Locale, slug: string | undefined): Story | undefined {
  return slug ? stories[locale][slug] : undefined;
}

export function listStories(locale: Locale): Story[] {
  return Object.values(stories[locale]);
}
