#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const prompts = [
  'Sketch a solo tool that comforts you during late-night coding.',
  'Describe a simple web3 widget that would have helped you ship a side hustle.',
  'List the trade-offs for turning a quick script into a publishable demo.'
];

const answers = [
  'Export the idea as a slow-updating CLI journal entry.',
  'Keep the interface lean: only one prompt per night.',
  'Tag the entry with mood and context so future me can recall the intent.'
];

const nextEntry = {
  timestamp: new Date().toISOString(),
  prompt: prompts[Math.floor(Math.random() * prompts.length)],
  answer: answers[Math.floor(Math.random() * answers.length)],
  mood: 'curious',
  tags: ['lumen', 'practice', 'v1']
};

const dataDir = path.resolve(__dirname, '../data');
const dataFile = path.join(dataDir, 'constellations.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const existing = fs.existsSync(dataFile)
  ? JSON.parse(fs.readFileSync(dataFile, 'utf8'))
  : [];

existing.push(nextEntry);

fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2));

console.log(`Appended new constellation: ${nextEntry.prompt}`);
