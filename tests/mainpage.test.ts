import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';

test.describe('Main page', () => {
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new MainPage(page);
    await mainPage.open();
  });

  test('shows missing fields alert when joining guild incomplete', async () => {
    await mainPage.fillName('Lev');
    await mainPage.fillEmail('adtsh@gmail.com');
    await mainPage.clickJoinGuild();
    await mainPage.verifyAlertVisible();
    await mainPage.clickOkButton();
    await mainPage.verifyAlertNotVisible();
  });

  test('Start Your Testing Quest opens quest configuration', async ({ page }) => {
    await mainPage.clickStartQuest();
    await expect(page).toHaveURL(/quest-configuration\.html$/);
  });

  test('Improve your skills opens trivia page', async () => {
    await mainPage.clickImproveSkills();
    await mainPage.expectNavigatedToTrivia();
  });

  test('Guild Info opens and closes dialog', async () => {
    await mainPage.clickGuildInfo();
    await mainPage.verifyGuildInfoDialogVisible();
    await mainPage.closeGuildInfoDialog();
  });

  test('fills the form and adds a guild member', async () => {
    await mainPage.fillName('Mira');
    await mainPage.fillEmail('mira@guild.test');
    await mainPage.selectSuperpower('invisibility');
    await mainPage.selectHeroAllegiance();
    await mainPage.checkSpeedSkill();
    await mainPage.checkHealingSkill();
    await mainPage.checkTechSkill();
    await mainPage.fillMembershipDate('2026-03-01');
    await mainPage.setSkillLevel('80');
    await mainPage.verifySkillLevel('80');
    await mainPage.clickJoinGuild();
    await mainPage.verifyMemberInTable('Mira', 'mira@guild.test');
  });

  test('shows portrait upload, help tooltip and testing party', async () => {
    await mainPage.verifyPhotoUploadVisible();
    await mainPage.verifyHelpTooltipVisible();
    await mainPage.verifyTestingPartyVisible();
    await mainPage.verifyGuildMembersTableVisible();
    await mainPage.dragHeroToTeam();
  });
});