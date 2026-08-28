export interface AlignmentReport {
  totalElements: number
  pixelSize: number
  origin: { left: number; top: number }
  misalignedElements: {
    element: HTMLElement
    rect: DOMRect
    errors: string[]
  }[]
}

const STRUCTURAL_SELECTOR = [
  '[data-pixel-align="strict"]',
  '.pixel-row',
  '.pixel-column',
  '.pixel-grid',
  '.pixel-stack',
  '[data-pixel-distribute="true"]',
].join(', ')

function readPixelSize(canvas: HTMLElement, requestedPixelSize?: number) {
  if (requestedPixelSize !== undefined) {
    return Number.isFinite(requestedPixelSize) && requestedPixelSize > 0 ? requestedPixelSize : 1.5
  }

  const value = getComputedStyle(canvas).getPropertyValue('--pixel').trim()
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1.5
}

function isAligned(value: number, pixelSize: number, tolerance: number) {
  const nearestGridLine = Math.round(value / pixelSize) * pixelSize
  return Math.abs(value - nearestGridLine) <= tolerance
}

/**
 * Validate geometry in the PixelCanvas coordinate system.
 *
 * The optional positional arguments are kept for backwards compatibility.
 * Omitting the first argument reads the actual --pixel value from the canvas,
 * which prevents the old 2px default from producing false positives.
 */
export function validateLayoutAlignment(
  requestedPixelSize?: number,
  tolerance = 0.05,
): AlignmentReport {
  if (typeof window === 'undefined') {
    return {
      totalElements: 0,
      pixelSize: requestedPixelSize ?? 1.5,
      origin: { left: 0, top: 0 },
      misalignedElements: [],
    }
  }

  const canvas = document.querySelector<HTMLElement>('[data-pixel-canvas="true"], .pixel-canvas')
  if (!canvas) {
    return {
      totalElements: 0,
      pixelSize: requestedPixelSize ?? 1.5,
      origin: { left: 0, top: 0 },
      misalignedElements: [],
    }
  }

  const pixelSize = readPixelSize(canvas, requestedPixelSize)
  const canvasRect = canvas.getBoundingClientRect()
  const elements = [
    canvas,
    ...Array.from(canvas.querySelectorAll<HTMLElement>(STRUCTURAL_SELECTOR)),
  ].filter((element, index, all) => {
    if (element.closest('[data-pixel-ignore="true"]')) return false
    return all.indexOf(element) === index
  })

  const misalignedElements: AlignmentReport['misalignedElements'] = []

  elements.forEach((element) => {
    const rect = element.getBoundingClientRect()
    const localLeft = rect.left - canvasRect.left
    const localTop = rect.top - canvasRect.top
    const errors: string[] = []

    if (!isAligned(rect.width, pixelSize, tolerance)) {
      errors.push(`Width ${rect.width.toFixed(2)}px is not aligned to ${pixelSize}px`)
    }
    if (!isAligned(rect.height, pixelSize, tolerance)) {
      errors.push(`Height ${rect.height.toFixed(2)}px is not aligned to ${pixelSize}px`)
    }
    if (!isAligned(localLeft, pixelSize, tolerance)) {
      errors.push(`X ${localLeft.toFixed(2)}px is not aligned to ${pixelSize}px`)
    }
    if (!isAligned(localTop, pixelSize, tolerance)) {
      errors.push(`Y ${localTop.toFixed(2)}px is not aligned to ${pixelSize}px`)
    }

    if (errors.length > 0) {
      misalignedElements.push({ element, rect, errors })
    }
  })

  return {
    totalElements: elements.length,
    pixelSize,
    origin: { left: canvasRect.left, top: canvasRect.top },
    misalignedElements,
  }
}
