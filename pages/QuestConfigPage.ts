import { expect, Locator, Page } from '@playwright/test';

export type QuestConfigurationData = {
  name: string;
  description: string;
  duration: string;
  questType?: 'rescue' | 'battle' | 'exploration';
  complexity?: string;
  reward?: string;
  teamSize?: string;
};

export class QuestConfigPage {
  private readonly page: Page;

  readonly HEADER_TEXT: Locator;
  readonly QUEST_NAME_INPUT: Locator;
  readonly QUEST_DESCRIPTION_INPUT: Locator;
  readonly COMPLEXITY_SELECT: Locator;
  readonly QUEST_TYPE_BUG_INVESTIGATION: Locator;
  readonly QUEST_TYPE_REGRESSION: Locator;
  readonly QUEST_TYPE_EXPLORATORY: Locator;
  readonly QUEST_DURATION_INPUT: Locator;
  readonly REWARD_SELECT: Locator;
  readonly TEAM_SIZE_SLIDER: Locator;
  readonly INITIATE_ADVENTURE_BUTTON: Locator;
  readonly ADVENTURE_CONFIRM_HEADING: Locator;
  readonly EMBARK_ON_TESTING_BUTTON: Locator;
  readonly RECONSIDER_STRATEGY_BUTTON: Locator;

  constructor(page: Page) {
    this.page = page;
    this.HEADER_TEXT = this.page.getByRole('heading', { name: 'QA Adventure Configuration' });
    this.QUEST_NAME_INPUT = this.page.getByPlaceholder('Enter thy test case name');
    this.QUEST_DESCRIPTION_INPUT = this.page.getByPlaceholder('Enter a description of thy test scenario');
    this.COMPLEXITY_SELECT = this.page.locator('#questLevel');
    this.QUEST_TYPE_BUG_INVESTIGATION = this.page.getByRole('radio', { name: 'Bug Investigation' });
    this.QUEST_TYPE_REGRESSION = this.page.getByRole('radio', { name: 'Regression Battle' });
    this.QUEST_TYPE_EXPLORATORY = this.page.getByRole('radio', { name: 'Exploratory Testing' });
    this.QUEST_DURATION_INPUT = this.page.locator('#questDuration');
    this.REWARD_SELECT = this.page.locator('#reward');
    this.TEAM_SIZE_SLIDER = this.page.locator('#teamSize');
    this.INITIATE_ADVENTURE_BUTTON = this.page.getByRole('button', {
      name: 'Initiate QA Adventure',
    });
    this.ADVENTURE_CONFIRM_HEADING = this.page.getByRole('heading', {
      name: 'Prepare thyself for an epic QA adventure!',
    });
    this.EMBARK_ON_TESTING_BUTTON = this.page.getByRole('button', { name: 'Embark on Testing!' });
    this.RECONSIDER_STRATEGY_BUTTON = this.page.getByRole('button', {
      name: 'Reconsider Thy Testing Strategy',
    });
  }

  async expectOnConfigPage() {
    await expect(this.page).toHaveURL(/quest-configuration\.html$/);
    await expect(this.HEADER_TEXT).toBeVisible();
  }

  async fillQuestName(name: string) {
    await this.QUEST_NAME_INPUT.fill(name);
  }

  async fillQuestDescription(description: string) {
    await this.QUEST_DESCRIPTION_INPUT.fill(description);
  }

  async selectComplexity(value: string) {
    await this.COMPLEXITY_SELECT.selectOption(value);
  }

  async selectQuestType(type: 'rescue' | 'battle' | 'exploration') {
    const map = {
      rescue: this.QUEST_TYPE_BUG_INVESTIGATION,
      battle: this.QUEST_TYPE_REGRESSION,
      exploration: this.QUEST_TYPE_EXPLORATORY,
    } as const;
    await map[type].check();
  }

  async fillQuestDuration(hours: string) {
    await this.QUEST_DURATION_INPUT.fill(hours);
  }

  async selectReward(value: string) {
    await this.REWARD_SELECT.selectOption(value);
  }

  async setTeamSize(value: string) {
    await this.TEAM_SIZE_SLIDER.fill(value);
  }

  async fillQuestConfiguration(data: QuestConfigurationData) {
    await this.fillQuestName(data.name);
    await this.fillQuestDescription(data.description);
    if (data.complexity) {
      await this.selectComplexity(data.complexity);
    }
    if (data.questType) {
      await this.selectQuestType(data.questType);
    }
    await this.fillQuestDuration(data.duration);
    if (data.reward) {
      await this.selectReward(data.reward);
    }
    if (data.teamSize) {
      await this.setTeamSize(data.teamSize);
    }
  }

  async submitInitiateAdventure() {
    await this.INITIATE_ADVENTURE_BUTTON.click();
  }

  async verifyConfigPageHeaderIsVisible() {
    await expect(this.HEADER_TEXT).toBeVisible();
  }

  async verifyColorOfInitiateButton() {
    await expect(this.INITIATE_ADVENTURE_BUTTON).toHaveCSS('background-color', 'rgb(139, 26, 26)');
  }

  async verifyAdventureConfirmationVisible(questName: string) {
    await expect(this.ADVENTURE_CONFIRM_HEADING).toBeVisible();
    await expect(this.page.getByText(`Test Quest Name: ${questName}`)).toBeVisible();
  }

  async clickEmbarkOnTesting() {
    await this.EMBARK_ON_TESTING_BUTTON.click();
  }

  async clickReconsiderStrategy() {
    await this.RECONSIDER_STRATEGY_BUTTON.click();
  }

  async expectStillOnConfigPage() {
    await expect(this.page).toHaveURL(/quest-configuration\.html$/);
  }
}