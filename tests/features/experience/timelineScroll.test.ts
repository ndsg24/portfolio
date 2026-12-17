import { expect, it } from '@jest/globals'
import { section, scrollable } from '../../helpers/sections'
import { getTimelineIndex } from '../../../src/features/experience/timelineScroll'

it.each([
  [-100, 0],
  [0, 0],
  [99, 0],
  [100, 1],
  [400, 2],
  [799, 4],
  [900, 4],
])('Should clamp and round timeline position %i to stop %i', (offset, index) => {
  const work = section('work')
  scrollable(work, offset)
  expect(getTimelineIndex(work, 5)).toBe(index)
  expect(getTimelineIndex(work, 1)).toBe(0)
})
it('Should avoid NaN when the timeline fits on screen', () => {
  expect(getTimelineIndex(section('work'), 6)).toBe(0)
})
