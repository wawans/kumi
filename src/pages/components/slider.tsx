import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";

function SingleSliderDemo() {
  const [volume, setVolume] = React.useState<number>(65);

  return (
    <div className="w-full max-w-sm">
      <Slider
        value={volume}
        onValueChange={(next) =>
          setVolume(Array.isArray(next) ? next[0] : next)
        }
        min={0}
        max={100}
        step={1}
        className="flex-col items-stretch gap-2"
      >
        <div className="flex items-center justify-between">
          <SliderLabel>Request rate limit</SliderLabel>
          <SliderValue>{() => `${volume}%`}</SliderValue>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="Request rate limit" />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

function RangeSliderDemo() {
  const [range, setRange] = React.useState<number[]>([25, 75]);

  return (
    <div className="w-full max-w-sm">
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange([...next]);
        }}
        min={0}
        max={100}
        step={5}
        className="flex-col items-stretch gap-2"
      >
        <div className="flex items-center justify-between">
          <SliderLabel>Budget window</SliderLabel>
          <SliderValue>{() => `$${range[0]} – $${range[1]}`}</SliderValue>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb index={0} aria-label="Minimum budget" />
            <SliderThumb index={1} aria-label="Maximum budget" />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "slider",
  usage: `import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@/components/ui/slider";

export function Example() {
  return (
    <Slider defaultValue={50}>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label="Volume" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}`,
  hero: {
    description:
      "Continuous or stepped numeric slider supporting single values, dual-thumb ranges, and vertical orientation.",
    code: `function SingleSliderDemo() {
  const [volume, setVolume] = React.useState<number>(65);

  return (
    <Slider
      value={volume}
      onValueChange={(next) => setVolume(Array.isArray(next) ? next[0] : next)}
      min={0}
      max={100}
      step={1}
      className="flex-col items-stretch gap-2"
    >
      <div className="flex items-center justify-between">
        <SliderLabel>Request rate limit</SliderLabel>
        <SliderValue>{() => \`\${volume}%\`}</SliderValue>
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label="Request rate limit" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}`,
    render: () => <SingleSliderDemo />,
  },
  examples: [
    {
      id: "range",
      title: "Range Selection",
      description:
        "Pass an array of two numbers and two SliderThumb elements to select a minimum and maximum range.",
      code: `function RangeSliderDemo() {
  const [range, setRange] = React.useState<number[]>([25, 75]);

  return (
    <Slider
      value={range}
      onValueChange={(next) => Array.isArray(next) && setRange([...next])}
      min={0}
      max={100}
      step={5}
      className="flex-col items-stretch gap-2"
    >
      <div className="flex items-center justify-between">
        <SliderLabel>Budget window</SliderLabel>
        <SliderValue>{() => \`$\${range[0]} – $\${range[1]}\`}</SliderValue>
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb index={0} aria-label="Minimum budget" />
          <SliderThumb index={1} aria-label="Maximum budget" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}`,
      render: () => <RangeSliderDemo />,
    },
    {
      id: "vertical",
      title: "Vertical Orientation",
      description:
        "Set orientation=\"vertical\" inside a fixed-height container for equalizer or zoom controls.",
      code: `<div className="flex h-36 items-center gap-8">
  <Slider orientation="vertical" defaultValue={30}>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb aria-label="Low frequency" />
      </SliderTrack>
    </SliderControl>
  </Slider>
  <Slider orientation="vertical" defaultValue={70}>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb aria-label="Mid frequency" />
      </SliderTrack>
    </SliderControl>
  </Slider>
  <Slider orientation="vertical" defaultValue={50}>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb aria-label="High frequency" />
      </SliderTrack>
    </SliderControl>
  </Slider>
</div>`,
      render: () => (
        <div className="flex h-36 items-center gap-8">
          <Slider orientation="vertical" defaultValue={30}>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label="Low frequency" />
              </SliderTrack>
            </SliderControl>
          </Slider>
          <Slider orientation="vertical" defaultValue={70}>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label="Mid frequency" />
              </SliderTrack>
            </SliderControl>
          </Slider>
          <Slider orientation="vertical" defaultValue={50}>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label="High frequency" />
              </SliderTrack>
            </SliderControl>
          </Slider>
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled State",
      description:
        "Disabled sliders block dragging and keyboard adjustments while preserving the current value.",
      code: `<div className="w-full max-w-sm">
  <Slider defaultValue={40} disabled className="flex-col items-stretch gap-2">
    <div className="flex items-center justify-between">
      <SliderLabel>Quota allocation</SliderLabel>
      <SliderValue />
    </div>
    <SliderControl>
      <SliderTrack>
        <SliderIndicator />
        <SliderThumb aria-label="Quota allocation" />
      </SliderTrack>
    </SliderControl>
  </Slider>
</div>`,
      render: () => (
        <div className="w-full max-w-sm">
          <Slider
            defaultValue={40}
            disabled
            className="flex-col items-stretch gap-2"
          >
            <div className="flex items-center justify-between">
              <SliderLabel>Quota allocation</SliderLabel>
              <SliderValue />
            </div>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label="Quota allocation" />
              </SliderTrack>
            </SliderControl>
          </Slider>
        </div>
      ),
    },
  ],
  exports: [
    "Slider",
    "SliderControl",
    "SliderTrack",
    "SliderIndicator",
    "SliderThumb",
    "SliderLabel",
    "SliderValue",
  ],
  api: [
    {
      name: "Slider",
      description: "Wraps @base-ui/react/slider Root.",
      props: [
        {
          name: "value",
          type: "number | readonly number[]",
          description: "Controlled numeric value or array of range values.",
        },
        {
          name: "defaultValue",
          type: "number | readonly number[]",
          description: "Initial value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: number | number[], eventDetails: Slider.Root.ChangeEventDetails) => void",
          description: "Called continuously while dragging or stepping with keys.",
        },
        {
          name: "min",
          type: "number",
          default: "0",
          description: "Minimum allowed value.",
        },
        {
          name: "max",
          type: "number",
          default: "100",
          description: "Maximum allowed value.",
        },
        {
          name: "step",
          type: "number",
          default: "1",
          description: "Increment size used for keyboard and pointer stepping.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Axis along which the track and thumb move.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables pointer and keyboard interaction.",
        },
      ],
    },
    {
      name: "SliderControl / SliderTrack / SliderIndicator / SliderThumb",
      description: "Composable Base UI slider geometry parts.",
      props: [
        {
          name: "index",
          type: "number",
          description: "On SliderThumb, identifies which value in a multi-thumb range array the thumb controls.",
        },
        {
          name: "aria-label",
          type: "string",
          description: "Accessible name for each SliderThumb when SliderLabel is not used or when multiple thumbs are present.",
        },
      ],
    },
  ],
  notes: [
    "Keyboard users can adjust a focused thumb with Arrow keys (by step), Page Up/Down (larger step), and Home/End (jump to min/max).",
    "SliderValue uses tabular-nums styling so live readout numbers stay aligned without jitter while dragging.",
    "When composing SliderLabel and SliderValue above the track, add className=\"flex-col items-stretch gap-2\" on Slider.",
  ],
};

export default doc;
