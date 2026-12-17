"use client";

import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";

import { cn } from "@/lib/utils";

/**
 * Slider on Base UI (supports `orientation="vertical"` and range values).
 * Thumb is a raised knob on the control surface with a line ring.
 */
const Slider = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Root>,
  React.ComponentProps<typeof BaseSlider.Root>
>(({ className, ...props }, ref) => (
  <BaseSlider.Root
    ref={ref}
    data-slot="slider"
    className={cn(
      "relative flex w-full touch-none items-center select-none data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
      className,
    )}
    {...props}
  />
));
Slider.displayName = "Slider";

const SliderControl = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Control>,
  React.ComponentProps<typeof BaseSlider.Control>
>(({ className, ...props }, ref) => (
  <BaseSlider.Control
    ref={ref}
    data-slot="slider-control"
    className={cn(
      "relative flex w-full items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
      className,
    )}
    {...props}
  />
));
SliderControl.displayName = "SliderControl";

const SliderTrack = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Track>,
  React.ComponentProps<typeof BaseSlider.Track>
>(({ className, ...props }, ref) => (
  <BaseSlider.Track
    ref={ref}
    data-slot="slider-track"
    className={cn(
      "relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
      className,
    )}
    {...props}
  />
));
SliderTrack.displayName = "SliderTrack";

const SliderIndicator = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Indicator>,
  React.ComponentProps<typeof BaseSlider.Indicator>
>(({ className, ...props }, ref) => (
  <BaseSlider.Indicator
    ref={ref}
    data-slot="slider-indicator"
    className={cn(
      "h-full bg-primary data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full",
      className,
    )}
    {...props}
  />
));
SliderIndicator.displayName = "SliderIndicator";

const SliderThumb = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Thumb>,
  React.ComponentProps<typeof BaseSlider.Thumb>
>(({ className, ...props }, ref) => (
  <BaseSlider.Thumb
    ref={ref}
    data-slot="slider-thumb"
    className={cn(
      "block size-4 shrink-0 rounded-full bg-card shadow-sm ring-1 ring-input transition-[box-shadow] outline-none select-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50 data-[dragging]:shadow-md data-disabled:pointer-events-none data-disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
SliderThumb.displayName = "SliderThumb";

const SliderLabel = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Label>,
  React.ComponentProps<typeof BaseSlider.Label>
>(({ className, ...props }, ref) => (
  <BaseSlider.Label
    ref={ref}
    data-slot="slider-label"
    className={cn("text-sm font-medium", className)}
    {...props}
  />
));
SliderLabel.displayName = "SliderLabel";

const SliderValue = React.forwardRef<
  React.ElementRef<typeof BaseSlider.Value>,
  React.ComponentProps<typeof BaseSlider.Value>
>(({ className, ...props }, ref) => (
  <BaseSlider.Value
    ref={ref}
    data-slot="slider-value"
    className={cn("text-xs text-muted-foreground tabular-nums", className)}
    {...props}
  />
));
SliderValue.displayName = "SliderValue";

export {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
  SliderLabel,
  SliderValue,
};
