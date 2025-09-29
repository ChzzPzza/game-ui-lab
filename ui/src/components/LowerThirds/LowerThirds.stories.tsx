import type { Meta, StoryObj } from "@storybook/react";
import LowerThirds from "./LowerThirds";

const meta: Meta<typeof LowerThirds> = {
  title: "Game/LowerThirds",
  component: LowerThirds,
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#000000' },
        { name: 'light', value: '#ffffff' },
      ],
    },
  },
  argTypes: {
    categoryText: {
      control: 'text',
      description: 'The text to display in the lower thirds graphic',
    },
    enableShimmer: {
      control: 'boolean',
      description: 'Enable the crawling shimmer animation effect',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        width: '100vw',
        position: 'relative'
      }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof LowerThirds>;

export const Default: Story = {
  args: {
    categoryText: "Category Title",
  },
};

export const CustomText: Story = {
  args: {
    categoryText: "ACHIEVEMENT UNLOCKED",
  },
};

export const ShortText: Story = {
  args: {
    categoryText: "NEW",
  },
};

export const LongText: Story = {
  args: {
    categoryText: "MULTIPLAYER CHAMPION",
  },
};

export const WithShimmer: Story = {
  args: {
    categoryText: "PET PEEVE",
    enableShimmer: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Lower thirds component with crawling shimmer animation effect along the border strokes.',
      },
    },
  },
};

export const ShimmerInteraction: Story = {
  args: {
    categoryText: "ACHIEVEMENT UNLOCKED",
    enableShimmer: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive shimmer effect showing two subtly crawling light shimmers along the golden border strokes. The left shimmer crawls from right to left, and the right shimmer crawls from left to right with a 1.5s delay.',
      },
    },
  },
};
