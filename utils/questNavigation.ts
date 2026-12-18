import { Page } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { QuestConfigPage } from '../pages/QuestConfigPage';
import { QuestPage } from '../pages/QuestPage';

export type QuestSetupOptions = {
  questName?: string;
  questDescription?: string;
  questDuration?: string;
  questType?: 'rescue' | 'battle' | 'exploration';
};

const DEFAULT_OPTIONS: Required<QuestSetupOptions> = {
  questName: 'Defect Slayer Campaign',
  questDescription: 'Hunt regressions across the realm.',
  questDuration: '4',
  questType: 'rescue',
};

/** Opens main → quest config → quest page with stored quest details. */
export async function openQuestPage(
  page: Page,
  options: QuestSetupOptions = {},
): Promise<{ mainPage: MainPage; questConfigPage: QuestConfigPage; questPage: QuestPage }> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const mainPage = new MainPage(page);
  const questConfigPage = new QuestConfigPage(page);
  const questPage = new QuestPage(page);

  await mainPage.open();
  await mainPage.clickStartQuest();
  await questConfigPage.fillQuestConfiguration({
    name: opts.questName,
    description: opts.questDescription,
    duration: opts.questDuration,
    questType: opts.questType,
  });
  await questConfigPage.submitInitiateAdventure();
  await questConfigPage.clickEmbarkOnTesting();
  await questPage.expectOnQuestPage();

  return { mainPage, questConfigPage, questPage };
}