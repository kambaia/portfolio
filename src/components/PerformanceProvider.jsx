import useDevicePerformance from "../hooks/useDevicePerformance";
import usePageVisibility from "../hooks/usePageVisibility";
import useReducedMotion from "../hooks/useReducedMotion";

import performanceConfig from "../utils/performanceConfig";

const PerformanceProvider = ({ children }) => {
  const device = useDevicePerformance();

  const isVisible = usePageVisibility();

  const reducedMotion = useReducedMotion();

  const config = reducedMotion
    ? performanceConfig.reducedMotion
    : performanceConfig[device.quality];

  const performanceSettings = {
    ...config,
    isVisible,
    quality: device.quality,
    reducedMotion,
  };

  return (
    <div
      data-performance={device.quality}
      data-reduced-motion={reducedMotion}
      className="min-h-screen"
    >
      {children(performanceSettings)}
    </div>
  );
};

export default PerformanceProvider;