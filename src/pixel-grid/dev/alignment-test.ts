export interface AlignmentReport {
  totalElements: number
  misalignedElements: {
    element: HTMLElement
    rect: DOMRect
    errors: string[]
  }[]
}

export function validateLayoutAlignment(pixelSize = 2, tolerance = 0.05): AlignmentReport {
  if (typeof window === 'undefined') {
    return { totalElements: 0, misalignedElements: [] }
  }

  const elements = Array.from(
    document.querySelectorAll<HTMLElement>('.pixel-canvas, .pixel-row, .pixel-column, .pixel-grid, .pixel-stack, .pixel-cluster, button, card')
  )

  const misalignedElements: AlignmentReport['misalignedElements'] = []

  const isDivisible = (val: number) => {
    const remainder = Math.abs(val % pixelSize)
    return remainder <= tolerance || Math.abs(remainder - pixelSize) <= tolerance
  }

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect()
    const errors: string[] = []

    if (!isDivisible(rect.width)) {
      errors.push(`Width ${rect.width.toFixed(2)}px is not divisible by ${pixelSize}px`)
    }
    if (!isDivisible(rect.height)) {
      errors.push(`Height ${rect.height.toFixed(2)}px is not divisible by ${pixelSize}px`)
    }
    if (!isDivisible(rect.left)) {
      errors.push(`X position ${rect.left.toFixed(2)}px is not divisible by ${pixelSize}px`)
    }
    if (!isDivisible(rect.top)) {
      errors.push(`Y position ${rect.top.toFixed(2)}px is not divisible by ${pixelSize}px`)
    }

    if (errors.length > 0) {
      misalignedElements.push({ element: el, rect, errors })
    }
  })

  return {
    totalElements: elements.length,
    misalignedElements,
  }
}
