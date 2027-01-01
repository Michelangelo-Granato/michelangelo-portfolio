export const LABEL_FONT_PX = 11

/** Generous average glyph width for the labels, so an estimate never comes out
 *  narrower than the text. Estimating keeps the server and client render equal. */
const LABEL_CHAR_PX = 7.5

/** Space between an axis label and the plot. */
export const LABEL_GAP_PX = 8

const MIN_LEFT_PX = 34

export function labelWidth(text: string): number {
  return text.length * LABEL_CHAR_PX
}

/** Left padding that fits the longest axis label. */
export function leftPadding(labels: string[]): number {
  return Math.max(MIN_LEFT_PX, Math.ceil(Math.max(...labels.map(labelWidth)) + LABEL_GAP_PX))
}

/** The start time lines up with the plot, or moves to the chart's left edge
 *  when it would otherwise run into the end time. */
export function startLabelX(start: string, end: string, plotLeft: number, plotRight: number): number {
  const needed = labelWidth(start) + LABEL_GAP_PX + labelWidth(end)
  return needed <= plotRight - plotLeft ? plotLeft : 0
}
