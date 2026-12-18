import { expect, Locator, Page } from '@playwright/test';

export class MainPage {
  private readonly page: Page;

  readonly NAME_INPUT_BOX: Locator;
  readonly EMAIL_INPUT_BOX: Locator;
  readonly SUPERPOWER_SELECT: Locator;
  readonly HERO_RADIO: Locator;
  readonly TRICKSTER_RADIO: Locator;
  readonly SPEED_CHECKBOX: Locator;
  readonly HEALING_CHECKBOX: Locator;
  readonly TECH_CHECKBOX: Locator;
  readonly DATE_INPUT: Locator;
  readonly SKILL_LEVEL_SLIDER: Locator;
  readonly SKILL_LEVEL_VALUE: Locator;
  readonly PHOTO_UPLOAD: Locator;
  readonly HELP_TOOLTIP: Locator;
  readonly TEAM_AREA: Locator;
  readonly HERO_POOL: Locator;
  readonly HERO1_IMAGE: Locator;
  readonly HERO2_IMAGE: Locator;
  readonly GUILD_INFO_BUTTON: Locator;
  readonly JOIN_GUILD_BUTTON: Locator;
  readonly IMPROVE_SKILLS_BUTTON: Locator;
  readonly START_QUEST_BUTTON: Locator;
  readonly MISSING_FIELD_ALERT: Locator;
  readonly OK_BUTTON: Locator;
  readonly INFO_DIALOG: Locator;
  readonly CLOSE_INFO_BUTTON: Locator;
  readonly GUILD_MEMBERS_TABLE: Locator;

  constructor(page: Page) {
    this.page = page;
    this.NAME_INPUT_BOX = this.page.getByTestId('name-input');
    this.EMAIL_INPUT_BOX = this.page.getByTestId('email-input');
    this.SUPERPOWER_SELECT = this.page.getByTestId('superpower-select');
    this.HERO_RADIO = this.page.getByTestId('hero-radio');
    this.TRICKSTER_RADIO = this.page.getByTestId('trickster-radio');
    this.SPEED_CHECKBOX = this.page.getByTestId('speed-checkbox');
    this.HEALING_CHECKBOX = this.page.getByTestId('healing-checkbox');
    this.TECH_CHECKBOX = this.page.getByTestId('tech-checkbox');
    this.DATE_INPUT = this.page.getByTestId('date-input');
    this.SKILL_LEVEL_SLIDER = this.page.getByTestId('level-range');
    this.SKILL_LEVEL_VALUE = this.page.locator('#skillLevelValue');
    this.PHOTO_UPLOAD = this.page.getByTestId('photo-upload');
    this.HELP_TOOLTIP = this.page.getByTestId('tooltip');
    this.TEAM_AREA = this.page.getByTestId('team-area');
    this.HERO_POOL = this.page.getByTestId('hero-pool');
    this.HERO1_IMAGE = this.page.getByTestId('hero1-image');
    this.HERO2_IMAGE = this.page.getByTestId('hero2-image');
    this.GUILD_INFO_BUTTON = this.page.getByTestId('guild-info-button');
    this.JOIN_GUILD_BUTTON = this.page.getByTestId('join-guild-button');
    this.IMPROVE_SKILLS_BUTTON = this.page.getByTestId('improve-skills-button');
    this.START_QUEST_BUTTON = this.page.getByTestId('start-quest-button');
    this.MISSING_FIELD_ALERT = this.page.getByText('By the decree of the');
    this.OK_BUTTON = this.page.getByRole('button', { name: 'Aye, I Shall Comply!' });
    this.INFO_DIALOG = this.page.getByTestId('info-dialog');
    this.CLOSE_INFO_BUTTON = this.page.getByTestId('close-info-button');
    this.GUILD_MEMBERS_TABLE = this.page.getByTestId('guild-members-table');
  }

  async open() {
    await this.page.goto('/');
  }

  async fillName(name: string) {
    await this.NAME_INPUT_BOX.fill(name);
  }

  async fillEmail(email: string) {
    await this.EMAIL_INPUT_BOX.fill(email);
  }

  async selectSuperpower(value: string) {
    await this.SUPERPOWER_SELECT.selectOption(value);
  }

  async selectHeroAllegiance() {
    await this.HERO_RADIO.check();
  }

  async selectTricksterAllegiance() {
    await this.TRICKSTER_RADIO.check();
  }

  async checkSpeedSkill() {
    await this.SPEED_CHECKBOX.check();
  }

  async checkHealingSkill() {
    await this.HEALING_CHECKBOX.check();
  }

  async checkTechSkill() {
    await this.TECH_CHECKBOX.check();
  }

  async fillMembershipDate(date: string) {
    await this.DATE_INPUT.fill(date);
  }

  async setSkillLevel(value: string) {
    await this.SKILL_LEVEL_SLIDER.fill(value);
  }

  async verifySkillLevel(value: string) {
    await expect(this.SKILL_LEVEL_VALUE).toHaveText(value);
  }

  async uploadPortrait(filePath: string) {
    await this.PHOTO_UPLOAD.setInputFiles(filePath);
  }

  async verifyPhotoUploadVisible() {
    await expect(this.PHOTO_UPLOAD).toBeVisible();
  }

  async verifyHelpTooltipVisible() {
    await expect(this.HELP_TOOLTIP).toBeVisible();
  }

  async verifyTestingPartyVisible() {
    await expect(this.TEAM_AREA).toBeVisible();
    await expect(this.HERO_POOL).toBeVisible();
    await expect(this.HERO1_IMAGE).toBeVisible();
    await expect(this.HERO2_IMAGE).toBeVisible();
  }

  async dragHeroToTeam() {
    await this.HERO1_IMAGE.dragTo(this.TEAM_AREA);
  }

  async clickJoinGuild() {
    await this.JOIN_GUILD_BUTTON.click();
  }

  async verifyAlertVisible() {
    await expect(this.MISSING_FIELD_ALERT).toBeVisible();
  }

  async clickOkButton() {
    await this.OK_BUTTON.click();
  }

  async verifyAlertNotVisible() {
    await expect(this.MISSING_FIELD_ALERT).not.toBeVisible();
  }

  async clickGuildInfo() {
    await this.GUILD_INFO_BUTTON.click();
  }

  async verifyGuildInfoDialogVisible() {
    await expect(this.INFO_DIALOG).toBeVisible();
  }

  async closeGuildInfoDialog() {
    await this.CLOSE_INFO_BUTTON.click();
  }

  async clickImproveSkills() {
    await this.IMPROVE_SKILLS_BUTTON.click();
  }

  async expectNavigatedToTrivia() {
    await expect(this.page).toHaveURL(/trivia\.html$/);
  }

  async clickStartQuest() {
    await this.START_QUEST_BUTTON.click();
  }

  async expectOnMainPage() {
    await expect(this.page).toHaveURL(/\/$/);
    await expect(this.START_QUEST_BUTTON).toBeVisible();
  }

  async verifyGuildMembersTableVisible() {
    await expect(this.GUILD_MEMBERS_TABLE).toBeVisible();
  }

  async verifyMemberInTable(name: string, email: string) {
    const row = this.GUILD_MEMBERS_TABLE.locator('tbody tr', { hasText: name });
    await expect(row).toContainText(email);
  }
}