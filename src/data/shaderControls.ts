export interface ShaderControls {
  distortionIntensity: number
  waveSpeed: number
  rgbShift: number
  motionEnabled: boolean
}

export const initialShaderControls: ShaderControls = {
  distortionIntensity: 58,
  waveSpeed: 45,
  rgbShift: 32,
  motionEnabled: true,
}
