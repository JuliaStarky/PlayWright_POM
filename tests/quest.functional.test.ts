import { test } from '@playwright/test';
import { QuestPage } from '../pages/QuestPage';
import { openQuestPage } from '../utils/questNavigation';

const QUEST_NAME = 'Regression Fortress';
const QUEST_DESCRIPTION = 'Break the build, then save the kingdom.';

test.describe('Quest page — functional requirements', () => {
  let questPage: QuestPage;

  test.beforeEach(async ({ page }) => {
    ({ questPage } = await openQuestPage(page, {
      questName: QUEST_NAME,
      questDescription: QUEST_DESCRIPTION,
    }));
  });

  test.describe('2.1 Quest details', () => {
    test('displays configured quest name and description', async () => {
      await questPage.expectQuestName(QUEST_NAME);
      await questPage.expectQuestDescription(QUEST_DESCRIPTION);
    });
  });

  test.describe('2.2 Progress tracking', () => {
    test('progress bar starts at 30%', async () => {
      await questPage.expectProgressPercent(30);
    });

    test('Fix Bug increases progress by 10%', async () => {
      await questPage.clickFixBug();
      await questPage.expectProgressPercent(40);
    });

    test('Find Bug decreases progress by 10%', async () => {
      await questPage.clickFindBug();
      await questPage.expectProgressPercent(20);
    });

    test('shows victory notification at 100% progress', async () => {
      for (let i = 0; i < 7; i++) {
        await questPage.clickFixBug();
      }
      await questPage.expectVictoryAlert();
      await questPage.expectProgressPercent(100);
      await questPage.dismissCustomAlert();
    });

    test('shows failure notification at 0% progress', async () => {
      for (let i = 0; i < 3; i++) {
        await questPage.clickFindBug();
      }
      await questPage.expectFailureAlert();
      await questPage.expectProgressPercent(0);
      await questPage.dismissCustomAlert();
    });
  });

  test.describe('2.3 Rewards system', () => {
    test('initial reward counts are zero', async () => {
      await questPage.expectRewardCounts(0, 0, 0);
    });

    test('Claim Bonus adds 10 Gold Coins', async () => {
      await questPage.clickClaimBonus();
      await questPage.expectRewardCounts(10, 0, 0);
    });

    test('Obtain QA Artifact adds 1 artifact', async () => {
      await questPage.clickObtainArtifact();
      await questPage.expectRewardCounts(0, 1, 0);
    });

    test('Earn Days Off adds 5 days', async () => {
      await questPage.clickEarnDaysOff();
      await questPage.expectRewardCounts(0, 0, 5);
    });
  });

  test.describe('2.4 Action buttons', () => {
    test('Fix Bug and Find Bug adjust progress', async () => {
      await questPage.clickFixBug();
      await questPage.expectProgressPercent(40);
      await questPage.clickFindBug();
      await questPage.expectProgressPercent(30);
    });

    test('reward buttons update counts', async () => {
      await questPage.clickClaimBonus();
      await questPage.clickObtainArtifact();
      await questPage.clickEarnDaysOff();
      await questPage.expectRewardCounts(10, 1, 5);
    });
  });

  test.describe('2.5 Custom actions', () => {
    test('valid custom action shows notification', async () => {
      const action = 'Execute exploratory charter';
      await questPage.submitCustomAction(action);
      await questPage.expectCustomActionAlert(action);
      await questPage.dismissCustomAlert();
    });

    test('empty custom action shows validation message', async () => {
      await questPage.clearCustomAction();
      await questPage.clickSubmitActionOnly();
      await questPage.expectCustomAlertMessage('Please enter a valid action.');
      await questPage.dismissCustomAlert();
    });
  });

  test.describe('2.6 Custom alerts', () => {
    test('victory alert when quest reaches 100%', async () => {
      for (let i = 0; i < 7; i++) {
        await questPage.clickFixBug();
      }
      await questPage.expectVictoryAlert();
      await questPage.dismissCustomAlert();
    });

    test('failure alert when quest reaches 0%', async () => {
      for (let i = 0; i < 3; i++) {
        await questPage.clickFindBug();
      }
      await questPage.expectFailureAlert();
      await questPage.dismissCustomAlert();
    });

    test('custom action alert for player input', async () => {
      await questPage.submitCustomAction('Pair testing session');
      await questPage.expectCustomActionAlert('Pair testing session');
      await questPage.dismissCustomAlert();
    });
  });

  test.describe('2.7 QA Warriors', () => {
    test('lists default warrior roster', async () => {
      await questPage.expectWarriorsDisplayed();
    });
  });
});