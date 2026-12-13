// Model names and image versions that go out of date. Week sources write the token, e.g. __CLAUDE_OPUS__,
// and tools/build_weeks.js puts the value in. Change them here, then run npm run build && npm test.
// Python version numbers inside lesson text stay where they are: they say which release added a feature.
module.exports = {
  CLAUDE_OPUS: 'claude-opus-5-5',
  CLAUDE_SONNET: 'claude-sonnet-5-5',
  CLAUDE_HAIKU: 'claude-haiku-4-5',
  PYTHON_IMAGE: 'python:3.13-slim'
};
