import React from 'react';
import './LowerThirds.css';

const LowerThirds = ({ categoryText = "Pet Peeve", enableShimmer = false }) => {
  return (
    <div className={`lower-thirds-container ${enableShimmer ? 'shimmer-enabled' : ''}`}>
      {/* Base lower thirds component */}
      <div className="lower-thirds">
        <div className="category-text-wrapper">
          <div className="category-text">
            <span>{categoryText}</span>
          </div>
        </div>
      </div>
      
      {/* Rim lighting layer */}
      <div className="rim-lighting"></div>
      
      {/* Shimmer accent elements */}
      <div className="shimmer-accent shimmer-left">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="2" viewBox="0 0 24 2" fill="none">
          <g style={{mixBlendMode: 'lighten'}} opacity="0.33" filter="url(#filter0_difn_227_134)">
            <ellipse cx="12" cy="1" rx="12" ry="1" fill="#E7D59F"/>
          </g>
          <g style={{mixBlendMode: 'plus-lighter'}} opacity="0.33" filter="url(#filter1_difn_227_134)">
            <ellipse cx="12" cy="1" rx="8" ry="1" fill="#E7D59F"/>
          </g>
          <defs>
            <filter id="filter0_difn_227_134" x="0" y="0" width="24" height="2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_227_134"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="8"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.858824 0 0 0 0 0.65098 0 0 0 1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_227_134"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_227_134" result="shape"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="0.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"/>
              <feBlend mode="normal" in2="shape" result="effect2_innerShadow_227_134"/>
              <feGaussianBlur stdDeviation="1" result="effect3_foregroundBlur_227_134"/>
              <feTurbulence type="fractalNoise" baseFrequency="4 4" stitchTiles="stitch" numOctaves="3" result="noise" seed="4365"/>
              <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise"/>
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
              </feComponentTransfer>
              <feComposite operator="in" in2="effect3_foregroundBlur_227_134" in="coloredNoise1" result="noise1Clipped"/>
              <feFlood floodColor="#AB842B" result="color1Flood"/>
              <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1"/>
              <feMerge result="effect4_noise_227_134">
                <feMergeNode in="effect3_foregroundBlur_227_134"/>
                <feMergeNode in="color1"/>
              </feMerge>
            </filter>
            <filter id="filter1_difn_227_134" x="4" y="0" width="16" height="2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_227_134"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="8"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.858824 0 0 0 0 0.65098 0 0 0 1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_227_134"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_227_134" result="shape"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="0.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"/>
              <feBlend mode="normal" in2="shape" result="effect2_innerShadow_227_134"/>
              <feGaussianBlur stdDeviation="1" result="effect3_foregroundBlur_227_134"/>
              <feTurbulence type="fractalNoise" baseFrequency="4 4" stitchTiles="stitch" numOctaves="3" result="noise" seed="4365"/>
              <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise"/>
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
              </feComponentTransfer>
              <feComposite operator="in" in2="effect3_foregroundBlur_227_134" in="coloredNoise1" result="noise1Clipped"/>
              <feFlood floodColor="#AB842B" result="color1Flood"/>
              <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1"/>
              <feMerge result="effect4_noise_227_134">
                <feMergeNode in="effect3_foregroundBlur_227_134"/>
                <feMergeNode in="color1"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
      
      <div className="shimmer-accent shimmer-right">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="2" viewBox="0 0 24 2" fill="none">
          <g style={{mixBlendMode: 'lighten'}} opacity="0.33" filter="url(#filter0_difn_227_134_right)">
            <ellipse cx="12" cy="1" rx="12" ry="1" fill="#E7D59F"/>
          </g>
          <g style={{mixBlendMode: 'plus-lighter'}} opacity="0.33" filter="url(#filter1_difn_227_134_right)">
            <ellipse cx="12" cy="1" rx="8" ry="1" fill="#E7D59F"/>
          </g>
          <defs>
            <filter id="filter0_difn_227_134_right" x="0" y="0" width="24" height="2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_227_134"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="8"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.858824 0 0 0 0 0.65098 0 0 0 1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_227_134"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_227_134" result="shape"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="0.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"/>
              <feBlend mode="normal" in2="shape" result="effect2_innerShadow_227_134"/>
              <feGaussianBlur stdDeviation="1" result="effect3_foregroundBlur_227_134"/>
              <feTurbulence type="fractalNoise" baseFrequency="4 4" stitchTiles="stitch" numOctaves="3" result="noise" seed="4365"/>
              <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise"/>
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
              </feComponentTransfer>
              <feComposite operator="in" in2="effect3_foregroundBlur_227_134" in="coloredNoise1" result="noise1Clipped"/>
              <feFlood floodColor="#AB842B" result="color1Flood"/>
              <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1"/>
              <feMerge result="effect4_noise_227_134">
                <feMergeNode in="effect3_foregroundBlur_227_134"/>
                <feMergeNode in="color1"/>
              </feMerge>
            </filter>
            <filter id="filter1_difn_227_134_right" x="4" y="0" width="16" height="2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_227_134"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="8"/>
              <feComposite in2="hardAlpha" operator="out"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.858824 0 0 0 0 0.65098 0 0 0 1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_227_134"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_227_134" result="shape"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset/>
              <feGaussianBlur stdDeviation="0.5"/>
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"/>
              <feBlend mode="normal" in2="shape" result="effect2_innerShadow_227_134"/>
              <feGaussianBlur stdDeviation="1" result="effect3_foregroundBlur_227_134"/>
              <feTurbulence type="fractalNoise" baseFrequency="4 4" stitchTiles="stitch" numOctaves="3" result="noise" seed="4365"/>
              <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise"/>
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
              </feComponentTransfer>
              <feComposite operator="in" in2="effect3_foregroundBlur_227_134" in="coloredNoise1" result="noise1Clipped"/>
              <feFlood floodColor="#AB842B" result="color1Flood"/>
              <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1"/>
              <feMerge result="effect4_noise_227_134">
                <feMergeNode in="effect3_foregroundBlur_227_134"/>
                <feMergeNode in="color1"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default LowerThirds;
