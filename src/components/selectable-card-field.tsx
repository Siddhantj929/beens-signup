import * as React from "react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mars, Venus, UserRound, CircleSlash } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Option = {
  value: string;
  label: string;
  description?: string;
  icon: LucideIcon;
};

type Props = {
  name: string;
  options?: Option[];
  defaultValue?: string;
  className?: string;
  disabled?: boolean;
};

export const genderOptions = [
  {
    value: "MALE",
    label: "Male",
    description: "He / Him",
    icon: Mars,
  },
  {
    value: "FEMALE",
    label: "Female",
    description: "She / Her",
    icon: Venus,
  },
  {
    value: "OTHERS",
    label: "Others",
    description: "Non-binary / Self-described",
    icon: UserRound,
  },
  {
    value: "PREFER_NOT_TO_SAY",
    label: "Prefer not to say",
    description: "Keep this private",
    icon: CircleSlash,
  },
];

export const SelectableCardField = React.forwardRef<HTMLInputElement, Props>(
  (
    { name, options = genderOptions, defaultValue, className, disabled },
    ref
  ) => {
    const [value, setValue] = React.useState(defaultValue ?? "");

    return (
      <>
        {/* Hidden input so value submits with form */}
        <Input
          ref={ref}
          type="hidden"
          name={name}
          value={value}
          disabled={disabled}
        />

        <div
          role="radiogroup"
          className={cn("grid grid-cols-2 gap-2", className)}
        >
          {options.map((opt) => {
            const selected = value === opt.value;
            const Icon = opt.icon;
            return (
              <Card
                key={opt.value}
                role="radio"
                tabIndex={disabled ? -1 : 0}
                aria-checked={selected}
                onClick={() => !disabled && setValue(opt.value)}
                onKeyDown={(e) => {
                  if (disabled) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setValue(opt.value);
                  }
                }}
                className={cn(
                  "cursor-pointer border py-2 px-3 transition-all duration-100 ease-linear",
                  selected
                    ? "border-primary ring-0 ring-primary bg-zinc-50"
                    : "hover:border-muted-foreground",
                  disabled ? "opacity-50 cursor-not-allowed" : "opacity-100"
                )}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="font-medium text-sm leading-none">
                      {opt.label}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </>
    );
  }
);

SelectableCardField.displayName = "SelectableCardField";
