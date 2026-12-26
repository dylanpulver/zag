// @vitest-environment jsdom

import { describe, expect, test } from "vitest"
import { normalizeProps, VanillaMachine } from "@zag-js/vanilla"
import { connect, machine } from "../src"

function setup() {
  const scrollArea = new VanillaMachine(machine, { id: "scroll-area" })
  scrollArea.start()
  const api = () => connect(scrollArea.service, normalizeProps)
  return { service: scrollArea.service, api }
}

describe("@zag-js/scroll-area data attributes", () => {
  test("marks the thumb of the scrolling axis like its scrollbar", () => {
    const { service, api } = setup()
    service.context.set("scrollingY", true)

    const scrolling = (orientation: "vertical" | "horizontal") => [
      api().getScrollbarProps({ orientation })["data-scrolling"],
      api().getThumbProps({ orientation })["data-scrolling"],
    ]

    expect(scrolling("vertical")).toEqual(["", ""])
    expect(scrolling("horizontal")).toEqual([undefined, undefined])
  })

  test("marks the root while hovered", async () => {
    const { service, api } = setup()
    expect(api().getRootProps()["data-hover"]).toBeUndefined()

    service.send({ type: "root.pointerenter", pointerType: "mouse" })
    await Promise.resolve()
    expect(api().getRootProps()["data-hover"]).toBe("")

    service.send({ type: "root.pointerleave" })
    await Promise.resolve()
    expect(api().getRootProps()["data-hover"]).toBeUndefined()
  })
})
