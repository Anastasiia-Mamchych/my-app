import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    clearable: { control: 'boolean' }
  }
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: { placeholder: 'Text input' }
};

export const Password: Story = {
  render: (args) => {
    const [value, setValue] = React.useState('');
    return (
      <Input
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onClear={() => setValue('')}
      />
    );
  },
  args: { type: 'password', placeholder: 'Password', clearable: true }
};


export const Number: Story = {
  args: { type: 'number', placeholder: 'Number input' }
};