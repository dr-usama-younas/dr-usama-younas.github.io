import { Img } from "@/components/core/Img";
import { assets } from "@/lib/assets";
import { cn } from "@/lib/utils";

/** The doctor at his desk, beside the About page heading, which already names him. */
export function DoctorPlate({ className }: { className?: string }) {
  return (
    <figure className={cn("mx-auto w-full max-w-[17rem] lg:mx-0", className)}>
      <div className="overflow-hidden rounded-xl shadow-md">
        <Img {...assets["doctor-desk"]} sizes="272px" />
      </div>
    </figure>
  );
}
