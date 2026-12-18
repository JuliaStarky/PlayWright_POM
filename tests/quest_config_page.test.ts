import { test } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { QuestConfigPage } from '../pages/QuestConfigPage';
import { QuestPage } from '../pages/QuestPage';

test.describe('Quest configuration page', () => {
  let mainPage: MainPage;
  let questConfigPage: QuestConfigPage;
  let questPage: QuestPage;

  const questName = 'Smoke Path Quest';
  const questDescription = 'Validate the embark flow end to end.';

  test.beforeEach(async ({ page }) => {
    mainPage = new MainPage(page);
    questConfigPage = new QuestConfigPage(page);
    questPage = new QuestPage(page);
    await mainPage.open();
    await mainPage.clickStartQuest();
    await questConfigPage.expectOnConfigPage();
  });

  test('header and initiate button styling', async () => {
    await questConfigPage.verifyConfigPageHeaderIsVisible();
    await questConfigPage.verifyColorOfInitiateButton();
  });

  test('embark on testing navigates to quest page', async () => {
    await questConfigPage.fillQuestConfiguration({
      name: questName,
      description: questDescription,
      duration: '2',
      questType: 'battle',
    });
    await questConfigPage.submitInitiateAdventure();
    await questConfigPage.verifyAdventureConfirmationVisible(questName);
    await questConfigPage.clickEmbarkOnTesting();
    await questPage.expectOnQuestPage();
    await questPage.expectQuestName(questName);
    await questPage.expectQuestDescription(questDescription);
  });

  test('reconsider strategy closes confirmation without leaving config page', async () => {
    await questConfigPage.fillQuestConfiguration({
      name: questName,
      description: questDescription,
      duration: '1',
      questType: 'exploration',
    });
    await questConfigPage.submitInitiateAdventure();
    await questConfigPage.verifyAdventureConfirmationVisible(questName);
    await questConfigPage.clickReconsiderStrategy();
    await questConfigPage.expectStillOnConfigPage();
  });
});