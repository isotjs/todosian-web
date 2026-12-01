import type { ReactNode } from "react";
import type { Shape } from "../content/shapes";

type ShapeMarkerProps = {
  shape: Shape;
  children: ReactNode;
};

export default function ShapeMarker({ shape, children }: ShapeMarkerProps) {
  const transform =
    shape.scale && shape.scale !== 1
      ? `translate(50 50) scale(${shape.scale}) translate(-50 -50)`
      : undefined;

  return (
    <div className="shape-marker">
      <svg className="shape-marker__shape" viewBox="0 0 100 100" aria-hidden="true">
        <path className="shape-marker__path" d={shape.d} transform={transform} />
      </svg>
      <span className="shape-marker__content">{children}</span>
    </div>
  );
}
