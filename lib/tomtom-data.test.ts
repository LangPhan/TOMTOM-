import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_COLOR,
  TOP_NAV_LINKS,
  FOOTER_LINKS,
  MENU_CATEGORIES,
  ABOUT_CONTENT,
  getTotalMenuItemCount,
  findMenuCategoryById,
} from './tomtom-data';

test('brand color matches primary red #FF1515 specification', () => {
  assert.equal(BRAND_COLOR, '#FF1515');
});

test('top navigation links include correct mailto and Instagram links', () => {
  const bookEvent = TOP_NAV_LINKS.find((l) => l.label === 'BOOK EVENT');
  assert.ok(bookEvent);
  assert.equal(bookEvent.href, 'mailto:hello@tomtomeats.com');

  const followUs = TOP_NAV_LINKS.find((l) => l.label === 'FOLLOW US');
  assert.ok(followUs);
  assert.equal(followUs.href, 'https://www.instagram.com/tomtom.eat/');
});

test('footer links include PK HUSET, HELLO@TOMTOMEATS.COM, and UberEATS', () => {
  const pkHuset = FOOTER_LINKS.find((l) => l.label === 'PK HUSET');
  assert.ok(pkHuset);
  assert.equal(pkHuset.href, 'https://pkhuset.com');

  const emailLink = FOOTER_LINKS.find((l) => l.label === 'HELLO@TOMTOMEATS.COM');
  assert.ok(emailLink);
  assert.equal(emailLink.href, 'mailto:hello@tomtomeats.com');

  const uberEats = FOOTER_LINKS.find((l) => l.label === 'UberEATS');
  assert.ok(uberEats);
  assert.equal(uberEats.href, 'https://www.ubereats.com/se');
});

test('menu categories contain all 7 sections and expected items', () => {
  assert.equal(MENU_CATEGORIES.length, 7);
  assert.equal(getTotalMenuItemCount(), 28);

  const rice = findMenuCategoryById('rice-dishes');
  assert.ok(rice);
  assert.equal(rice.items[0].name, 'PAD BEEF');
  assert.equal(rice.items[0].price, 139);
  assert.equal(rice.items[0].badge, 'STAFF TOP PICK');

  const noodles = findMenuCategoryById('noodle-dishes');
  assert.ok(noodles);
  const woonSen = noodles.items.find((i) => i.name === 'WOON SEN');
  assert.ok(woonSen);
  assert.equal(woonSen.badge, 'GOLD');
  assert.equal(woonSen.price, 129);
});

test('about content contains OUR STORY heading and all story paragraphs', () => {
  assert.equal(ABOUT_CONTENT.title, 'OUR STORY');
  assert.equal(ABOUT_CONTENT.paragraphs.length, 6);
  assert.ok(ABOUT_CONTENT.paragraphs[0].includes('Asien 2003'));
  assert.equal(ABOUT_CONTENT.paragraphs[5], 'GOOD VIBES ONLY. NI SKA MED.');
});
