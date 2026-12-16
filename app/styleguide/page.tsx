import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/taut/accordion";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/taut/avatar";
import { Badge } from "@/components/ui/taut/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/taut/card";
import { Separator } from "@/components/ui/taut/separator";
import { Switch } from "@/components/ui/taut/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/taut/tabs";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@/components/ui/taut/tooltip";

// Internal reference page for comparing tokens against Figma. Not indexed.
export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const headings = [
  ["heading-h1", "Heading 1"],
  ["heading-h2", "Heading 2"],
  ["heading-h3", "Heading 3"],
  ["heading-h4", "Heading 4"],
  ["heading-h5", "Heading 5"],
  ["heading-h6", "Heading 6"],
] as const;

const bodySizes = [
  ["text-large", "Text large"],
  ["text-medium", "Text medium"],
  ["text-regular", "Text regular"],
  ["text-small", "Text small"],
  ["text-tiny", "Text tiny"],
] as const;

const swatches = [
  "bg-neutral-lightest",
  "bg-neutral-lighter",
  "bg-neutral-light",
  "bg-neutral",
  "bg-neutral-dark",
  "bg-neutral-darker",
  "bg-neutral-darkest",
  "bg-flamingo-lightest",
  "bg-flamingo-lighter",
  "bg-flamingo-light",
  "bg-flamingo",
  "bg-flamingo-dark",
  "bg-flamingo-darker",
  "bg-flamingo-darkest",
];

const tautFaqs = [
  ["One open at a time?", "Yes. Opening one question closes the last."],
  [
    "Is the answer in the HTML?",
    'Yes, as hidden="until-found", so search engines and find-in-page can read it.',
  ],
  [
    "What moves?",
    "The open piece lifts away and rounds out on the Taut spring. Reduced motion skips it.",
  ],
];

const shadows = [
  "shadow-xxs",
  "shadow-xs",
  "shadow-sm",
  "shadow-md",
  "shadow-lg",
  "shadow-xl",
  "shadow-2xl",
];

function Cube() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3Z" />
    </svg>
  );
}

export default function StyleGuide() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-20 px-5 py-16 md:px-16">
      <section className="space-y-6">
        <p className="tagline">Typography</p>
        {headings.map(([cls, label]) => (
          <p key={cls} className={`${cls} font-serif`}>
            {label}
          </p>
        ))}
        <div className="grid gap-6 md:grid-cols-5">
          {bodySizes.map(([cls, label]) => (
            <div key={cls} className={cls}>
              <p className="font-bold">{label} bold</p>
              <p className="font-semibold">{label} semi bold</p>
              <p className="font-medium">{label} medium</p>
              <p>{label} normal</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <p className="tagline">Colors</p>
        <div className="grid grid-cols-7 gap-3">
          {swatches.map((cls) => (
            <div
              key={cls}
              className={`${cls} border-border h-16 rounded-sm border`}
            />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["scheme-1", "scheme-2", "scheme-3"].map((s) => (
            <div key={s} className={`${s} border-border rounded-lg border p-6`}>
              <p className="heading-h6 mb-4">{s}</p>
              <div className="bg-foreground border-border text-small rounded-sm border p-4">
                Foreground color
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <p className="tagline">Shadows</p>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-7">
          {shadows.map((cls) => (
            <div
              key={cls}
              className={`${cls} text-tiny rounded-sm bg-white p-4`}
            >
              {cls}
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        {(["light", "dark"] as const).map((tone) => (
          <div
            key={tone}
            className={`space-y-4 p-8 ${tone === "dark" ? "bg-neutral-darkest" : ""}`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <Button tone={tone}>Button</Button>
              <Button tone={tone} variant="secondary">
                Button
              </Button>
              <Button tone={tone} variant="link">
                Button
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button tone={tone} size="sm" iconLeft={<Cube />}>
                Button
              </Button>
              <Button
                tone={tone}
                size="sm"
                variant="secondary"
                iconRight={<Cube />}
              >
                Button
              </Button>
              <Button tone={tone} iconOnly aria-label="Example">
                <Cube />
              </Button>
              <Button tone={tone} href="/" variant="link" iconRight={<Cube />}>
                Link
              </Button>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-10">
        <div className="space-y-2">
          <p className="tagline">Taut UI</p>
          <p className="text-small text-muted max-w-xl">
            Components from Taut UI (taut-ui.com, MIT, on Base UI), restyled
            onto our tokens in components/ui/taut/. Press any of them: the
            ripple and the spring are the Taut part.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-small font-semibold">Accordion</p>
            <Accordion>
              {tautFaqs.map(([q, a]) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="text-regular">
                    {q}
                  </AccordionTrigger>
                  <AccordionPanel>
                    <p className="text-small text-muted">{a}</p>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="space-y-4">
            <p className="text-small font-semibold">Tabs</p>
            <Tabs defaultValue="web">
              <TabsList>
                <TabsTab value="web">Websites</TabsTab>
                <TabsTab value="apps">Web apps</TabsTab>
                <TabsTab value="email">Email</TabsTab>
              </TabsList>
              <TabsPanel value="web" className="text-small text-muted p-2">
                Default list: tinted track, black thumb that springs between
                tabs.
              </TabsPanel>
              <TabsPanel value="apps" className="text-small text-muted p-2">
                Web apps panel.
              </TabsPanel>
              <TabsPanel value="email" className="text-small text-muted p-2">
                Email panel.
              </TabsPanel>
            </Tabs>
            <Tabs defaultValue="a">
              <TabsList variant="underline">
                <TabsTab value="a">Overview</TabsTab>
                <TabsTab value="b">Process</TabsTab>
                <TabsTab value="c">Results</TabsTab>
              </TabsList>
            </Tabs>
          </div>

          <div className="space-y-4">
            <p className="text-small font-semibold">Badge and Tag chip</p>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Default</Badge>
              <Badge variant="brand">Brand</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge size="lg" variant="brand">
                In development
              </Badge>
              <Tag>Tag chip</Tag>
              <Tag as="p" muted>
                Section label
              </Tag>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-small font-semibold">Avatar, Tooltip, Switch</p>
            <div className="flex flex-wrap items-center gap-6">
              <AvatarGroup>
                {["CN", "AO", "TK"].map((i) => (
                  <Avatar key={i}>
                    <AvatarFallback>{i}</AvatarFallback>
                  </Avatar>
                ))}
              </AvatarGroup>
              <Avatar size="lg" className="bg-flamingo-lightest">
                <AvatarFallback className="text-flamingo-darker font-semibold">
                  JD
                </AvatarFallback>
              </Avatar>
              <Tooltip>
                <TooltipTrigger className="bg-tint hover:bg-tint-strong text-small rounded-sm px-3 py-2 font-medium">
                  Hover me
                </TooltipTrigger>
                <TooltipPopup>
                  Tooltips spring out from the trigger
                </TooltipPopup>
              </Tooltip>
              <Switch aria-label="Example switch" defaultChecked />
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-small font-semibold">Card</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Filled card</CardTitle>
                  <CardDescription>bg-tint, 8px radius.</CardDescription>
                </CardHeader>
              </Card>
              <Card variant="outlined" ripple render={<button type="button" />}>
                <CardHeader>
                  <CardTitle>Pressable card</CardTitle>
                  <CardDescription>Outlined, with the ripple.</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-small font-semibold">Separator</p>
            <div className="text-small flex h-6 items-center gap-4">
              <span>Design</span>
              <Separator orientation="vertical" />
              <span>Build</span>
              <Separator orientation="vertical" />
              <span>Grow</span>
            </div>
            <Separator />
          </div>
        </div>
      </section>
    </main>
  );
}
