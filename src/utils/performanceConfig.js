const performanceConfig = {
  low: {
    particleCount: 30,
    fps: 30,
    enableBlur: false,
    enableParticles: true,
    enableHeavyAnimations: false,
  },

  medium: {
    particleCount: 60,
    fps: 45,
    enableBlur: true,
    enableParticles: true,
    enableHeavyAnimations: false,
  },

  high: {
    particleCount: 100,
    fps: 60,
    enableBlur: true,
    enableParticles: true,
    enableHeavyAnimations: true,
  },

  reducedMotion: {
    particleCount: 0,
    fps: 0,
    enableBlur: false,
    enableParticles: false,
    enableHeavyAnimations: false,
  },
};

export default performanceConfig;