import { useMemo } from "react";

const useDevicePerformance = () => {
  const performance = useMemo(() => {
    if (typeof window === "undefined") {
      return {
        quality: "low",
        particleCount: 30,
        enableBlur: false,
        enableHeavyAnimations: false,
        fps: 30,
      };
    }

    const cores = navigator.hardwareConcurrency || 2;

    const memory = navigator.deviceMemory || 2;

    const connection = navigator.connection;

    const saveData = connection?.saveData || false;

    const slowNetwork = ["slow-2g", "2g", "3g"].includes(
      connection?.effectiveType
    );

    const lowEndDevice =
      cores <= 4 || memory <= 4 || saveData || slowNetwork;

    const mediumDevice =
      cores <= 6 || memory <= 8;

    if (lowEndDevice) {
      return {
        quality: "low",
        particleCount: 30,
        enableBlur: false,
        enableHeavyAnimations: false,
        fps: 30,
      };
    }

    if (mediumDevice) {
      return {
        quality: "medium",
        particleCount: 60,
        enableBlur: true,
        enableHeavyAnimations: false,
        fps: 45,
      };
    }

    return {
      quality: "high",
      particleCount: 100,
      enableBlur: true,
      enableHeavyAnimations: true,
      fps: 60,
    };
  }, []);

  return performance;
};

export default useDevicePerformance;