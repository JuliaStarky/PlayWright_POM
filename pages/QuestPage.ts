import { expect, Locator, Page } from '@playwright/test';

export class QuestPage {
  private readonly page: Page;

  readonly QUEST_NAME_HEADING: Locator;
  readonly QUEST_DESCRIPTION_TEXT: Locator;
  readonly PROGRESS_BAR_FILL: Locator;
  readonly FIX_BUG_BUTTON: Locator;
  readonly FIND_BUG_BUTTON: Locator;
  readonly CLAIM_BONUS_BUTTON: Locator;
  readonly OBTAIN_ARTIFACT_BUTTON: Locator;
  readonly EARN_DAYS_OFF_BUTTON: Locator;
  readonly CUSTOM_ACTION_INPUT: Locator;
  readonly SUBMIT_ACTION_BUTTON: Locator;
  readonly GOLD_COUNT: Locator;
  readonly ARTIFACT_COUNT: Locator;
  readonly DAYS_OFF_COUNT: Locator;
  readonly CUSTOM_ALERT: Locator;
  readonly CUSTOM_ALERT_MESSAGE: Locator;
  readonly CUSTOM_ALERT_DISMISS_BUTTON: Locator;
  readonly QA_WARRIORS_LIST: Locator;

  constructor(page: Page) {
    this.page = page;
    this.QUEST_NAME_HEADING = this.page.locator('#questName');
    this.QUEST_DESCRIPTION_TEXT = this.page.locator('#questDescription');
    this.PROGRESS_BAR_FILL = this.page.locator('#progressBarFill');
    this.FIX_BUG_BUTTON = this.page.getByRole('button', { name: 'Fix Bug' });
    this.FIND_BUG_BUTTON = this.page.getByRole('button', { name: 'Find Bug' });
    this.CLAIM_BONUS_BUTTON = this.page.getByRole('button', { name: 'Claim Bonus' });
    this.OBTAIN_ARTIFACT_BUTTON = this.page.getByRole('button', { name: 'Obtain QA Artifact' });
    this.EARN_DAYS_OFF_BUTTON = this.page.getByRole('button', { name: 'Earn Days Off' });
    this.CUSTOM_ACTION_INPUT = this.page.locator('#customInput');
    this.SUBMIT_ACTION_BUTTON = this.page.getByRole('button', { name: 'Submit Action' });
    this.GOLD_COUNT = this.page.locator('#goldCount');
    this.ARTIFACT_COUNT = this.page.locator('#artifactCount');
    this.DAYS_OFF_COUNT = this.page.locator('#honorCount');
    this.CUSTOM_ALERT = this.page.locator('#customAlert');
    this.CUSTOM_ALERT_MESSAGE = this.page.locator('#customAlertMessage');
    this.CUSTOM_ALERT_DISMISS_BUTTON = this.page.getByRole('button', {
      name: 'Aye, I Shall Comply!',
    });
    this.QA_WARRIORS_LIST = this.page.locator('h2:text("QA Warriors") + ul');
  }

  async expectOnQuestPage() {
    await expect(this.page).toHaveURL(/quest\.html$/);
    await expect(this.FIX_BUG_BUTTON).toBeVisible();
  }

  async expectQuestName(name: string) {
    await expect(this.QUEST_NAME_HEADING).toHaveText(`QA Quest: ${name}`);
  }

  async expectQuestDescription(description: string) {
    await expect(this.QUEST_DESCRIPTION_TEXT).toHaveText(description);
  }

  async getProgressPercent(): Promise<number> {
    const width = await this.PROGRESS_BAR_FILL.evaluate((el) => parseInt(el.style.width, 10));
    return width;
  }

  async expectProgressPercent(percent: number) {
    await expect(this.PROGRESS_BAR_FILL).toHaveAttribute('style', new RegExp(`width:\\s*${percent}%`));
    await expect(this.PROGRESS_BAR_FILL).toHaveText(`${percent}% Defect-Free`);
  }

  async clickFixBug() {
    await this.FIX_BUG_BUTTON.click();
  }

  async clickFindBug() {
    await this.FIND_BUG_BUTTON.click();
  }

  async clickClaimBonus() {
    await this.CLAIM_BONUS_BUTTON.click();
  }

  async clickObtainArtifact() {
    await this.OBTAIN_ARTIFACT_BUTTON.click();
  }

  async clickEarnDaysOff() {
    await this.EARN_DAYS_OFF_BUTTON.click();
  }

  async getGoldCount(): Promise<number> {
    return Number(await this.GOLD_COUNT.textContent());
  }

  async getArtifactCount(): Promise<number> {
    return Number(await this.ARTIFACT_COUNT.textContent());
  }

  async getDaysOffCount(): Promise<number> {
    return Number(await this.DAYS_OFF_COUNT.textContent());
  }

  async expectRewardCounts(gold: number, artifacts: number, daysOff: number) {
    await expect(this.GOLD_COUNT).toHaveText(String(gold));
    await expect(this.ARTIFACT_COUNT).toHaveText(String(artifacts));
    await expect(this.DAYS_OFF_COUNT).toHaveText(String(daysOff));
  }

  async submitCustomAction(action: string) {
    await this.CUSTOM_ACTION_INPUT.fill(action);
    await this.SUBMIT_ACTION_BUTTON.click();
  }

  async clearCustomAction() {
    await this.CUSTOM_ACTION_INPUT.fill('');
  }

  async clickSubmitActionOnly() {
    await this.SUBMIT_ACTION_BUTTON.click();
  }

  async expectCustomAlertMessage(message: string | RegExp) {
    await expect(this.CUSTOM_ALERT).toBeVisible();
    await expect(this.CUSTOM_ALERT_MESSAGE).toHaveText(message);
  }

  async expectVictoryAlert() {
    await this.expectCustomAlertMessage('🎉 Victory! All defects vanquished! 🎉');
  }

  async expectFailureAlert() {
    await this.expectCustomAlertMessage('💀 Quest Failed! The bugs have taken over. 💀');
  }

  async expectCustomActionAlert(action: string) {
    await this.expectCustomAlertMessage(`You have performed the action: ${action}`);
  }

  async dismissCustomAlert() {
    await this.CUSTOM_ALERT_DISMISS_BUTTON.click();
    await expect(this.CUSTOM_ALERT).toBeHidden();
  }

  async expectWarriorsDisplayed() {
    const warriors = this.QA_WARRIORS_LIST.locator('li');
    await expect(warriors).toHaveCount(3);
    await expect(warriors.nth(0)).toHaveText('Warrior 1: Bug Hunter');
    await expect(warriors.nth(1)).toHaveText('Warrior 2: Code Guardian');
    await expect(warriors.nth(2)).toHaveText('Warrior 3: Test Mage');
  }
}