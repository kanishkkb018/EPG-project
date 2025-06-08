"use client"

import React from "react"

import { GradientHeading } from "./gradient-heading"
import LogoCarousel from "./logo-carousel"

export function MainLogoCarousel() {
  return (
    <div className="space-y-8 bg-black py-20">
      <div className="w-full max-w-screen-lg mx-auto flex flex-col items-center space-y-8">
        <div className="text-center">
          <GradientHeading variant="secondary">
            Trusted by Industry Leaders
          </GradientHeading>
          <div>
            <p className="text-lg max-w-md text-center text-neutral-500 pt-2">Join the ranks of forward-thinking companies already leveraging our AI technology</p>
          </div>
        </div>

        <LogoCarousel columnCount={4} />
      </div>
    </div>
  )
}
