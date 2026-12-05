const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { resolve, join } = require('node:path');

const ROOT = resolve(__dirname, '..');
const components = [
  'src/components/Testimonials.tsx',
  'src/components/landing/TestimonialCarousel.tsx',
  'src/components/locations/LocationTestimonials.tsx',
];
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

for (const path of components) {
  test(`${path} renders no testimonial ratings or review counts`, () => {
    const source = read(path);
    assert.doesNotMatch(source, /\bStar\b|\.rating\b|rating\s*:|out of 5|trusted by hundreds/i);
    assert.doesNotMatch(source, /reviewCount|ratingValue|aggregateRating/);
  });
}

test('testimonial copy contains no held fleet contract or priority dispatch terms', () => {
  const source = components.map(read).join('\n');
  assert.doesNotMatch(source, /corporate contracts?|fleet contracts?|priority dispatch|guaranteed response|volume pricing|account managers?/i);
});

test('location testimonial data contains no ratings or review counts', () => {
  const directory = join(ROOT, 'src/data/locations');
  const files = [
    join(directory, 'counties.ts'),
    join(directory, 'types.ts'),
    ...readdirSync(join(directory, 'cities')).filter(file => file.endsWith('.ts')).map(file => join(directory, 'cities', file)),
  ];
  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /aggregateRating|reviewCount|ratingValue|rating\s*:|five stars/i, file);
  }
});
