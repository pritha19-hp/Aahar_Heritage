const test = require('node:test');
const assert = require('node:assert/strict');

global.window = global;
require('./food-guide-data.js');
const { answer } = require('./food-historian-knowledge.js');
const foods = global.AAHAR_DEFAULT_FOODS;

test('explains the Kolkata biryani potato story with a caveat and citations', () => {
  const reply = answer('Why does Kolkata biryani have a potato?', foods);
  assert.match(reply, /potato/i);
  assert.match(reply, /debated/i);
  assert.match(reply, /https:\/\/www\.sahapedia\.org/);
});

test('answers Tiretti breakfast questions with research links', () => {
  const reply = answer('What can I try at Tiretti Bazaar breakfast?', foods);
  assert.match(reply, /dumplings/i);
  assert.match(reply, /time-specific/i);
  assert.match(reply, /researcher\.manipal\.edu/);
});

test('handles the kathi roll origin as a commonly credited account', () => {
  const reply = answer('Who invented the kathi roll?', foods);
  assert.match(reply, /Nizam/);
  assert.match(reply, /commonly credited/i);
  assert.match(reply, /indianexpress\.com/);
});

test('uses the official GI registry for Banglar Rasogolla', () => {
  const reply = answer('Is Banglar Rasogolla GI registered?', foods);
  assert.match(reply, /registered/i);
  assert.match(reply, /West Bengal/);
  assert.match(reply, /search\.ipindia\.gov\.in/);
});

test('answers restaurant and dish lookup from the food guide', () => {
  const reply = answer('Where can I find Mughlai paratha?', foods);
  assert.match(reply, /Anadi Cabin/);
  assert.match(reply, /Esplanade/);
  assert.match(reply, /google\.com\/maps\/dir/);
});

test('gives an honest capability description for unsupported questions', () => {
  const reply = answer('Can you analyze my spreadsheet?', foods);
  assert.match(reply, /not a live AI service/i);
  assert.match(reply, /food walks/i);
});

test('prioritizes restaurant listings for recommendation questions', () => {
  const reply = answer('Where should I eat Kolkata biryani?', foods);
  assert.match(reply, /Arsalan/);
  assert.match(reply, /Directions/);
});
