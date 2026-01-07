import { Input } from "@/components/ui/input";
import { useState } from "react";

const MAX_CHARS = 20;

export function TextInputWithCounter({ ...props }) {
  const [count, setCount] = useState(0);

  return (
    <div className="relative">
      <Input
        onChange={(e) => setCount(e.target.value.length)}
        maxLength={MAX_CHARS}
        {...props}
      />

      <div className="text-xs text-muted-foreground text-right absolute -top-6 right-0 mb-1">
        {count}/{MAX_CHARS}
      </div>
    </div>
  );
}
